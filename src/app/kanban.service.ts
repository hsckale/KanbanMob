import { Injectable, NgZone } from '@angular/core';
import { Auth, User, createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { Firestore, addDoc, arrayUnion, collection, deleteDoc, doc, getDocs, onSnapshot, query, updateDoc, where, writeBatch } from 'firebase/firestore';
import { Observable } from 'rxjs';
import { firebaseAuth, firebaseDb } from './firebase';

export type TaskStatus = 'todo' | 'doing' | 'done';
export type BoardPermission = 'owner' | 'editor' | 'viewer';
export type InvitePermission = Exclude<BoardPermission, 'owner'>;

export interface KanbanTask {
  id: string;
  text: string;
  status: TaskStatus;
}

export interface KanbanBoard {
  id: string;
  name: string;
  description: string;
  ownerId: string;
  ownerEmail: string;
  memberIds: string[];
  permission: BoardPermission;
  tasks: KanbanTask[];
  updatedAt: number;
  updatedById?: string;
  updatedByEmail?: string;
  detailsUpdatedAt?: number;
}

export interface BoardInvitation {
  id: string;
  boardId: string;
  boardName: string;
  email: string;
  permission: InvitePermission;
  inviterEmail: string;
}

@Injectable({ providedIn: 'root' })
export class KanbanService {
  readonly configured = Boolean(firebaseAuth && firebaseDb);
  private readonly auth = firebaseAuth as Auth | null;
  private readonly db = firebaseDb as Firestore | null;

  constructor(private readonly ngZone: NgZone) {}

  authChanges(): Observable<User | null> {
    return new Observable((subscriber) => {
      if (!this.auth) {
        subscriber.next(null);
        subscriber.complete();
        return;
      }
      return onAuthStateChanged(
        this.auth,
        (user) => this.ngZone.run(() => subscriber.next(user)),
        (error) => this.ngZone.run(() => subscriber.error(error))
      );
    });
  }

  async signIn(email: string, password: string): Promise<void> {
    this.requireFirebase();
    await signInWithEmailAndPassword(this.auth!, email, password);
  }

  async register(email: string, password: string): Promise<void> {
    this.requireFirebase();
    await createUserWithEmailAndPassword(this.auth!, email, password);
  }

  async signOut(): Promise<void> {
    if (this.auth) await signOut(this.auth);
  }

  watchBoards(user: User, next: (boards: KanbanBoard[]) => void, error: (error: Error) => void): () => void {
    this.requireFirebase();
    const boardsQuery = query(collection(this.db!, 'boards'), where('memberIds', 'array-contains', user.uid));
    return onSnapshot(
      boardsQuery,
      (snapshot) => {
        const boards = snapshot.docs
          .map((item) => {
            const data = item.data();
            const isOwner = data['ownerId'] === user.uid;
            const permission = isOwner ? 'owner' : data['members']?.[user.uid];
            return {
              id: item.id,
              name: String(data['name'] ?? ''),
              description: String(data['description'] ?? ''),
              ownerId: String(data['ownerId'] ?? ''),
              ownerEmail: String(data['ownerEmail'] ?? ''),
              memberIds: Object.keys(data['members'] ?? {}),
              permission: permission as BoardPermission,
              tasks: Array.isArray(data['tasks']) ? (data['tasks'] as KanbanTask[]) : [],
              updatedAt: Number(data['updatedAt'] ?? 0),
              updatedById: String(data['updatedById'] ?? ''),
              updatedByEmail: String(data['updatedByEmail'] ?? ''),
              detailsUpdatedAt: Number(data['detailsUpdatedAt'] ?? (data['updatedByEmail'] ? data['updatedAt'] : 0)),
            };
          })
          .filter((board) => board.permission);

        this.ngZone.run(() => {
          next(boards.sort((first, second) => second.updatedAt - first.updatedAt));
        });
      },
      (err) => {
        this.ngZone.run(() => error(err));
      }
    );
  }

  watchInvitations(user: User, next: (invitations: BoardInvitation[]) => void, error: (error: Error) => void): () => void {
    this.requireFirebase();
    const email = user.email?.trim().toLowerCase();
    if (!email) {
      next([]);
      return () => undefined;
    }
    const invitationsQuery = query(
      collection(this.db!, 'boardInvites'),
      where('email', '==', email),
      where('status', '==', 'pending')
    );
    return onSnapshot(
      invitationsQuery,
      (snapshot) => {
        const invitations = snapshot.docs.map((item) => {
          const data = item.data();
          return {
            id: item.id,
            boardId: String(data['boardId'] ?? ''),
            boardName: String(data['boardName'] ?? ''),
            email: String(data['email'] ?? ''),
            permission: data['permission'] as InvitePermission,
            inviterEmail: String(data['inviterEmail'] ?? ''),
          };
        });
        this.ngZone.run(() => next(invitations));
      },
      (err) => this.ngZone.run(() => error(err))
    );
  }

  async inviteMember(board: KanbanBoard, inviter: User, email: string, permission: InvitePermission): Promise<void> {
    this.requireFirebase();
    if (board.permission !== 'owner') throw new Error('Somente o proprietário pode convidar pessoas.');
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || normalizedEmail === inviter.email?.trim().toLowerCase()) {
      throw new Error('Informe o e-mail de outra pessoa.');
    }
    await addDoc(collection(this.db!, 'boardInvites'), {
      boardId: board.id,
      boardName: board.name,
      email: normalizedEmail,
      permission,
      inviterId: inviter.uid,
      inviterEmail: inviter.email ?? '',
      status: 'pending',
      createdAt: Date.now(),
    });
  }

  async acceptInvitation(invitation: BoardInvitation, user: User): Promise<void> {
    this.requireFirebase();
    if (!user.email || user.email.trim().toLowerCase() !== invitation.email) {
      throw new Error('Entre com a conta do e-mail que recebeu este convite.');
    }
    const batch = writeBatch(this.db!);
    batch.update(doc(this.db!, 'boards', invitation.boardId), {
      [`members.${user.uid}`]: invitation.permission,
      memberIds: arrayUnion(user.uid),
      lastInviteId: invitation.id,
    });
    batch.update(doc(this.db!, 'boardInvites', invitation.id), {
      status: 'accepted',
      acceptedBy: user.uid,
    });
    await batch.commit();
  }

  async deleteBoard(board: KanbanBoard, user: User): Promise<void> {
    this.requireFirebase();
    if (board.ownerId !== user.uid) {
      throw new Error('Somente o proprietário pode excluir este quadro.');
    }

    const invitationsQuery = query(collection(this.db!, 'boardInvites'), where('inviterId', '==', user.uid));
    const invitations = await getDocs(invitationsQuery);
    const boardInvitations = invitations.docs.filter((item) => item.data()['boardId'] === board.id);

    for (let index = 0; index < boardInvitations.length; index += 499) {
      const batch = writeBatch(this.db!);
      boardInvitations.slice(index, index + 499).forEach((item) => batch.delete(item.ref));
      await batch.commit();
    }

    const batch = writeBatch(this.db!);
    const boardRef = doc(this.db!, 'boards', board.id);
    const deletionRef = doc(collection(this.db!, 'boardDeletions'));
    batch.set(deletionRef, {
      boardId: board.id,
      requestedById: user.uid,
      requestedByEmail: user.email ?? '',
      deletedAt: Date.now(),
    });
    batch.delete(boardRef);
    await batch.commit();
  }

  async createBoard(user: User, name: string, description: string): Promise<void> {
    this.requireFirebase();
    await addDoc(collection(this.db!, 'boards'), {
      name,
      description,
      ownerId: user.uid,
      ownerEmail: user.email ?? '',
      members: { [user.uid]: 'owner' },
      memberIds: [user.uid],
      lastInviteId: '',
      tasks: [],
      updatedAt: Date.now(),
      updatedById: user.uid,
      updatedByEmail: user.email ?? '',
    });
  }

  async updateBoard(board: KanbanBoard, name: string, description: string, user: User): Promise<void> {
    this.requireFirebase();
    if (!['owner', 'editor'].includes(board.permission)) {
      throw new Error('Você não tem permissão para editar este quadro.');
    }
    await updateDoc(doc(this.db!, 'boards', board.id), {
      name,
      description,
      updatedAt: Date.now(),
      updatedById: user.uid,
      updatedByEmail: user.email ?? '',
    });
  }

  async saveTasks(board: KanbanBoard, tasks: KanbanTask[], user?: User): Promise<void> {
    this.requireFirebase();
    const update: Record<string, unknown> = {
      tasks,
      updatedAt: Date.now(),
    };
    if (user) {
      update['updatedById'] = user.uid;
      update['updatedByEmail'] = user.email ?? '';
    }
    await updateDoc(doc(this.db!, 'boards', board.id), update);
  }

  async updateBoardDetails(board: KanbanBoard, user: User, name: string, description: string): Promise<void> {
    this.requireFirebase();
    if (!['owner', 'editor'].includes(board.permission)) {
      throw new Error('Você não tem permissão para editar este quadro.');
    }
    const auditAt = Math.max(Date.now(), board.updatedAt + 1);
    await updateDoc(doc(this.db!, 'boards', board.id), {
      name,
      description,
      updatedBy: user.uid,
      updatedByEmail: user.email?.trim().toLowerCase() ?? '',
      detailsUpdatedAt: auditAt,
      updatedAt: auditAt,
    });
  }

  private requireFirebase(): void {
    if (!this.configured) throw new Error('Configure as credenciais do Firebase nos arquivos src/environments/environment*.ts.');
  }
}

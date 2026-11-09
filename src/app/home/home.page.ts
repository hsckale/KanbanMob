import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonContent } from '@ionic/angular';
import { User } from 'firebase/auth';
import { BoardInvitation, InvitePermission, KanbanBoard, KanbanService, KanbanTask, TaskStatus, BoardPermission } from '../kanban.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [CommonModule, FormsModule, IonContent],
})
export class HomePage implements OnInit, OnDestroy {
  user: User | null = null;
  boards: KanbanBoard[] = [];
  invitations: BoardInvitation[] = [];
  selectedBoardId = '';
  email = '';
  password = '';
  taskText = '';
  boardName = '';
  boardDescription = '';
  editBoardName = '';
  editBoardDescription = '';
  inviteEmail = '';
  invitePermission: InvitePermission = 'editor';
  newTaskStatus: TaskStatus = 'todo';
  isRegistering = false;
  showBoardForm = false;
  isEditingBoard = false;
  showBoardEditForm = false;
  showInviteForm = false;
  busy = false;
  errorMessage = '';
  readonly statuses: { id: TaskStatus; label: string }[] = [
    { id: 'todo', label: 'A fazer' },
    { id: 'doing', label: 'Em andamento' },
    { id: 'done', label: 'Concluído' }
  ];
  private stopAuth?: () => void;
  private stopBoards?: () => void;
  private stopInvitations?: () => void;

  constructor(
    private readonly kanban: KanbanService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  get configured(): boolean { return this.kanban.configured; }
  get selectedBoard(): KanbanBoard | undefined { return this.boards.find((board) => board.id === this.selectedBoardId); }
  get canEdit(): boolean { return ['owner', 'editor'].includes(this.selectedBoard?.permission ?? ''); }
  get canDeleteBoard(): boolean {
    const board = this.selectedBoard;
    return Boolean(board && this.user && board.ownerId === this.user.uid);
  }
  get canInvite(): boolean { return this.selectedBoard?.permission === 'owner'; }

  ngOnInit(): void {
    const subscription = this.kanban.authChanges().subscribe({
      next: (user) => {
        this.user = user;
        this.boards = [];
        this.invitations = [];
        this.stopBoards?.();
        this.stopInvitations?.();
        if (user && this.configured) {
          this.stopBoards = this.kanban.watchBoards(user, (boards) => {
            this.boards = boards;
            if (!boards.some((board) => board.id === this.selectedBoardId)) this.selectedBoardId = boards[0]?.id ?? '';
            this.cdr.markForCheck();
          }, (error) => {
            this.showError(error);
            this.cdr.markForCheck();
          });
          this.stopInvitations = this.kanban.watchInvitations(user, (invitations) => {
            this.invitations = invitations;
            this.cdr.markForCheck();
          }, (error) => {
            this.showError(error);
            this.cdr.markForCheck();
          });
        }
        this.cdr.markForCheck();
      },
      error: (error) => {
        this.showError(error);
        this.cdr.markForCheck();
      }
    });
    this.stopAuth = () => subscription.unsubscribe();
  }

  ngOnDestroy(): void { this.stopAuth?.(); this.stopBoards?.(); this.stopInvitations?.(); }

  async authenticate(): Promise<void> {
    await this.perform(async () => {
      if (this.isRegistering) await this.kanban.register(this.email.trim(), this.password);
      else await this.kanban.signIn(this.email.trim(), this.password);
      this.password = '';
    });
  }

  async logout(): Promise<void> { await this.perform(() => this.kanban.signOut()); }

  async createBoard(): Promise<void> {
    if (!this.user || !this.boardName.trim()) return;
    await this.perform(async () => {
      await this.kanban.createBoard(this.user!, this.boardName.trim(), this.boardDescription.trim());
      this.boardName = '';
      this.boardDescription = '';
      this.showBoardForm = false;
    });
  }

  startEditingBoard(): void {
    const board = this.selectedBoard;
    if (!board || !this.canEdit) return;
    this.editBoardName = board.name;
    this.editBoardDescription = board.description;
    this.isEditingBoard = true;
  }

  cancelEditingBoard(): void {
    this.isEditingBoard = false;
    this.editBoardName = '';
    this.editBoardDescription = '';
  }

  async updateBoard(): Promise<void> {
    const board = this.selectedBoard;
    const user = this.user;
    const name = this.editBoardName.trim();
    const description = this.editBoardDescription.trim();
    if (!board || !user || !this.canEdit || !name) return;

    const previousBoard = { ...board };
    const updatedAt = Date.now();
    board.name = name;
    board.description = description;
    board.updatedAt = updatedAt;
    board.updatedById = user.uid;
    board.updatedByEmail = user.email ?? '';
    this.isEditingBoard = false;
    this.errorMessage = '';
    this.busy = true;
    this.cdr.markForCheck();

    try {
      await this.kanban.updateBoard(board, name, description, user);
      this.editBoardName = '';
      this.editBoardDescription = '';
    } catch (error) {
      Object.assign(board, previousBoard);
      this.isEditingBoard = true;
      this.showError(error);
    } finally {
      this.busy = false;
      this.cdr.markForCheck();
    }
  }

  async inviteMember(): Promise<void> {
    const board = this.selectedBoard;
    if (!board || !this.user || !this.canInvite || !this.inviteEmail.trim()) return;
    await this.perform(async () => {
      await this.kanban.inviteMember(board, this.user!, this.inviteEmail, this.invitePermission);
      this.inviteEmail = '';
      this.invitePermission = 'editor';
      this.showInviteForm = false;
    });
  }

  startBoardEdit(): void {
    const board = this.selectedBoard;
    if (!board || !this.canEdit) return;
    this.editBoardName = board.name;
    this.editBoardDescription = board.description;
    this.showBoardEditForm = true;
  }

  async saveBoardDetails(): Promise<void> {
    const board = this.selectedBoard;
    const user = this.user;
    const name = this.editBoardName.trim();
    const description = this.editBoardDescription.trim();
    if (!board || !user || !this.canEdit || !name) return;

    const previous = { name: board.name, description: board.description, updatedAt: board.updatedAt };
    board.name = name;
    board.description = description;
    board.updatedAt = Date.now();
    this.showBoardEditForm = false;
    this.cdr.markForCheck();

    await this.perform(async () => {
      try {
        await this.kanban.updateBoardDetails(board, user, name, description);
      } catch (error) {
        board.name = previous.name;
        board.description = previous.description;
        board.updatedAt = previous.updatedAt;
        this.showBoardEditForm = true;
        throw error;
      }
    });
  }

  async acceptInvitation(invitation: BoardInvitation): Promise<void> {
    if (!this.user) return;
    await this.perform(async () => {
      await this.kanban.acceptInvitation(invitation, this.user!);
      this.selectedBoardId = invitation.boardId;
    });
  }

  async deleteSelectedBoard(): Promise<void> {
    const board = this.selectedBoard;
    const user = this.user;
    if (!board || !user || !this.canDeleteBoard || this.busy) return;

    const confirmed = window.confirm(`Excluir permanentemente o quadro "${board.name}"? Esta ação não pode ser desfeita.`);
    if (!confirmed) return;

    this.busy = true;
    this.errorMessage = '';
    this.cdr.markForCheck();
    try {
      await this.kanban.deleteBoard(board, user);
      this.boards = this.boards.filter((item) => item.id !== board.id);
      this.selectedBoardId = this.boards[0]?.id ?? '';
      this.isEditingBoard = false;
      this.showInviteForm = false;
      this.inviteEmail = '';
      this.taskText = '';
    } catch (error) {
      this.showError(error);
    } finally {
      this.busy = false;
      this.cdr.markForCheck();
    }
  }

  async addTask(): Promise<void> {
    const board = this.selectedBoard;
    const user = this.user;
    if (!board || !this.canEdit || !this.taskText.trim()) return;
    const previousTasks = [...board.tasks];
    const text = this.taskText.trim();
    const newTask: KanbanTask = { id: crypto.randomUUID(), text, status: this.newTaskStatus };
    const updatedTasks = [...board.tasks, newTask];

    board.tasks = updatedTasks;
    this.taskText = '';
    this.cdr.markForCheck();

    try {
      await this.kanban.saveTasks(board, updatedTasks, user ?? undefined);
    } catch (error) {
      board.tasks = previousTasks;
      this.taskText = text;
      this.showError(error);
      this.cdr.markForCheck();
    }
  }

  async moveTask(task: KanbanTask, status: TaskStatus): Promise<void> {
    const board = this.selectedBoard;
    const user = this.user;
    if (!board || !this.canEdit || task.status === status) return;
    const previousTasks = [...board.tasks];
    const updatedTasks = board.tasks.map((item) => (item.id === task.id ? { ...item, status } : item));

    board.tasks = updatedTasks;
    this.cdr.markForCheck();

    try {
      await this.kanban.saveTasks(board, updatedTasks, user ?? undefined);
    } catch (error) {
      board.tasks = previousTasks;
      this.showError(error);
      this.cdr.markForCheck();
    }
  }

  async deleteTask(task: KanbanTask): Promise<void> {
    const board = this.selectedBoard;
    const user = this.user;
    if (!board || !this.canEdit) return;
    const previousTasks = [...board.tasks];
    const updatedTasks = board.tasks.filter((item) => item.id !== task.id);

    board.tasks = updatedTasks;
    this.cdr.markForCheck();

    try {
      await this.kanban.saveTasks(board, updatedTasks, user ?? undefined);
    } catch (error) {
      board.tasks = previousTasks;
      this.showError(error);
      this.cdr.markForCheck();
    }
  }

  trackById(_index: number, item: { id: string }): string {
    return item.id;
  }

  trackByStatus(_index: number, item: { id: TaskStatus }): string {
    return item.id;
  }

  tasksFor(status: TaskStatus): KanbanTask[] { return this.selectedBoard?.tasks.filter((task) => task.status === status) ?? []; }

  permissionLabel(permission: BoardPermission): string {
    return ({ owner: 'Proprietário', editor: 'Editor', viewer: 'Visualizador' })[permission];
  }

  private async perform(action: () => Promise<void>): Promise<void> {
    this.busy = true;
    this.errorMessage = '';
    try {
      await action();
    } catch (error) {
      this.showError(error);
    } finally {
      this.busy = false;
      this.cdr.markForCheck();
    }
  }

  private showError(error: unknown): void {
    const code = (error as { code?: string })?.code;
    const messages: Record<string, string> = {
      'auth/invalid-credential': 'E-mail ou senha inválidos.',
      'auth/email-already-in-use': 'Este e-mail já possui uma conta.',
      'auth/weak-password': 'A senha deve conter pelo menos 6 caracteres.',
      'auth/invalid-email': 'Informe um e-mail válido.',
      'permission-denied': 'Sem permissão para acessar estes dados.',
      'already-exists': 'Esta pessoa já tem acesso ao quadro.'
    };
    this.errorMessage = messages[code ?? ''] ?? (error instanceof Error ? error.message : 'Não foi possível concluir a operação.');
  }
}

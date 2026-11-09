import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { User } from 'firebase/auth';
import { HomePage } from './home.page';
import { KanbanService, KanbanBoard } from '../kanban.service';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;
  let kanbanService: KanbanService;

  beforeEach(async () => {
    vi.restoreAllMocks();
    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    kanbanService = TestBed.inject(KanbanService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should optimistically add a task to the selected board', async () => {
    const mockBoard: KanbanBoard = {
      id: 'board-1',
      name: 'Board Test',
      description: '',
      ownerId: 'user-1',
      ownerEmail: 'test@example.com',
      memberIds: ['user-1'],
      permission: 'owner',
      tasks: [],
      updatedAt: Date.now(),
      updatedById: '',
      updatedByEmail: ''
    };

    component.boards = [mockBoard];
    component.selectedBoardId = 'board-1';
    component.taskText = 'Nova tarefa';
    component.newTaskStatus = 'todo';

    const saveSpy = vi.spyOn(kanbanService, 'saveTasks').mockResolvedValue();

    await component.addTask();

    expect(component.selectedBoard?.tasks.length).toBe(1);
    expect(component.selectedBoard?.tasks[0].text).toBe('Nova tarefa');
    expect(component.selectedBoard?.tasks[0].status).toBe('todo');
    expect(component.taskText).toBe('');
    expect(saveSpy).toHaveBeenCalled();
  });

  it('should update board details for a member with edit permission', async () => {
    const mockBoard: KanbanBoard = {
      id: 'board-1',
      name: 'Board Test',
      description: 'Descrição antiga',
      ownerId: 'owner-1',
      ownerEmail: 'owner@example.com',
      memberIds: ['owner-1', 'user-1'],
      permission: 'editor',
      tasks: [],
      updatedAt: 1
    };
    const user = { uid: 'user-1', email: 'editor@example.com' } as User;
    component.user = user;
    component.boards = [mockBoard];
    component.selectedBoardId = mockBoard.id;
    component.editBoardName = '  Novo nome  ';
    component.editBoardDescription = '  Nova descrição  ';
    const updateSpy = vi.spyOn(kanbanService, 'updateBoardDetails').mockResolvedValue();

    await component.saveBoardDetails();

    expect(updateSpy).toHaveBeenCalledWith(mockBoard, user, 'Novo nome', 'Nova descrição');
    expect(component.selectedBoard?.name).toBe('Novo nome');
    expect(component.selectedBoard?.description).toBe('Nova descrição');
    expect(component.showBoardEditForm).toBe(false);
  });

  it('should not update board details for a viewer', async () => {
    component.user = { uid: 'user-1', email: 'viewer@example.com' } as User;
    component.boards = [{
      id: 'board-1',
      name: 'Board Test',
      description: '',
      ownerId: 'owner-1',
      ownerEmail: 'owner@example.com',
      memberIds: ['owner-1', 'user-1'],
      permission: 'viewer',
      tasks: [],
      updatedAt: 1
    }];
    component.selectedBoardId = 'board-1';
    component.editBoardName = 'Nome alterado';
    const updateSpy = vi.spyOn(kanbanService, 'updateBoardDetails').mockResolvedValue();

    await component.saveBoardDetails();

    expect(updateSpy).not.toHaveBeenCalled();
    expect(component.selectedBoard?.name).toBe('Board Test');
  });

  it('should display who last changed the board details and when', () => {
    component.user = { uid: 'user-1', email: 'editor@example.com' } as User;
    component.boards = [{
      id: 'board-1',
      name: 'Board Test',
      description: 'Descrição do quadro',
      ownerId: 'owner-1',
      ownerEmail: 'owner@example.com',
      memberIds: ['owner-1', 'user-1'],
      permission: 'editor',
      tasks: [],
      updatedAt: 1,
      updatedByEmail: 'editor@example.com',
      detailsUpdatedAt: new Date(2026, 10, 7, 14, 30).getTime()
    }];
    component.selectedBoardId = 'board-1';
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Última alteração das informações:');
    expect(fixture.nativeElement.textContent).toContain('editor@example.com');
  });

  it('should optimistically move a task to a different status', async () => {
    const mockBoard: KanbanBoard = {
      id: 'board-1',
      name: 'Board Test',
      description: '',
      ownerId: 'user-1',
      ownerEmail: 'test@example.com',
      memberIds: ['user-1'],
      permission: 'owner',
      tasks: [{ id: 'task-1', text: 'Tarefa 1', status: 'todo' }],
      updatedAt: Date.now(),
      updatedById: '',
      updatedByEmail: ''
    };

    component.boards = [mockBoard];
    component.selectedBoardId = 'board-1';

    const saveSpy = vi.spyOn(kanbanService, 'saveTasks').mockResolvedValue();

    await component.moveTask(mockBoard.tasks[0], 'doing');

    expect(component.selectedBoard?.tasks[0].status).toBe('doing');
    expect(saveSpy).toHaveBeenCalled();
  });

  it('should optimistically delete a task from the selected board', async () => {
    const mockBoard: KanbanBoard = {
      id: 'board-1',
      name: 'Board Test',
      description: '',
      ownerId: 'user-1',
      ownerEmail: 'test@example.com',
      memberIds: ['user-1'],
      permission: 'owner',
      tasks: [{ id: 'task-1', text: 'Tarefa 1', status: 'todo' }],
      updatedAt: Date.now(),
      updatedById: '',
      updatedByEmail: ''
    };

    component.boards = [mockBoard];
    component.selectedBoardId = 'board-1';

    const saveSpy = vi.spyOn(kanbanService, 'saveTasks').mockResolvedValue();

    await component.deleteTask(mockBoard.tasks[0]);

    expect(component.selectedBoard?.tasks.length).toBe(0);
    expect(saveSpy).toHaveBeenCalled();
  });

  it('should optimistically update board details for editors', async () => {
    const mockBoard: KanbanBoard = {
      id: 'board-1',
      name: 'Board Test',
      description: '',
      ownerId: 'user-1',
      ownerEmail: 'test@example.com',
      memberIds: ['user-1'],
      permission: 'editor',
      tasks: [],
      updatedAt: Date.now(),
      updatedById: '',
      updatedByEmail: ''
    };
    component.boards = [mockBoard];
    component.selectedBoardId = mockBoard.id;
    component.editBoardName = 'Quadro atualizado';
    component.editBoardDescription = 'Nova descrição';
    component.user = { uid: 'user-1', email: 'test@example.com' } as User;
    const updateSpy = vi.spyOn(kanbanService, 'updateBoard').mockResolvedValue();

    await component.updateBoard();

    expect(component.selectedBoard?.name).toBe('Quadro atualizado');
    expect(component.selectedBoard?.description).toBe('Nova descrição');
    expect(component.selectedBoard?.updatedByEmail).toBe('test@example.com');
    expect(updateSpy).toHaveBeenCalledWith(mockBoard, 'Quadro atualizado', 'Nova descrição', component.user);
    expect(component.isEditingBoard).toBe(false);
  });

  it('should not update board details for viewers', async () => {
    const mockBoard: KanbanBoard = {
      id: 'board-1',
      name: 'Board Test',
      description: '',
      ownerId: 'user-1',
      ownerEmail: 'test@example.com',
      memberIds: ['user-1'],
      permission: 'viewer',
      tasks: [],
      updatedAt: Date.now(),
      updatedById: '',
      updatedByEmail: ''
    };
    component.boards = [mockBoard];
    component.selectedBoardId = mockBoard.id;
    component.editBoardName = 'Tentativa de alteração';
    component.user = { uid: 'user-1', email: 'test@example.com' } as User;
    const updateSpy = vi.spyOn(kanbanService, 'updateBoard');

    await component.updateBoard();

    expect(component.selectedBoard?.name).toBe('Board Test');
    expect(updateSpy).not.toHaveBeenCalled();
  });

  it('should keep the board when the owner cancels deletion', async () => {
    const mockBoard: KanbanBoard = {
      id: 'board-1',
      name: 'Board Test',
      description: '',
      ownerId: 'user-1',
      ownerEmail: 'test@example.com',
      memberIds: ['user-1'],
      permission: 'owner',
      tasks: [],
      updatedAt: Date.now(),
      updatedById: '',
      updatedByEmail: ''
    };
    component.user = { uid: 'user-1', email: 'test@example.com' } as User;
    component.boards = [mockBoard];
    component.selectedBoardId = mockBoard.id;
    const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(false);
    const deleteSpy = vi.spyOn(kanbanService, 'deleteBoard').mockResolvedValue();

    await component.deleteSelectedBoard();

    expect(confirmSpy).toHaveBeenCalledWith(expect.stringContaining('Board Test'));
    expect(deleteSpy).not.toHaveBeenCalled();
    expect(component.selectedBoard?.id).toBe('board-1');
    confirmSpy.mockRestore();
    deleteSpy.mockRestore();
  });

  it('should delete the board after confirmation for its owner', async () => {
    const mockBoard: KanbanBoard = {
      id: 'board-1',
      name: 'Board Test',
      description: '',
      ownerId: 'user-1',
      ownerEmail: 'test@example.com',
      memberIds: ['user-1'],
      permission: 'owner',
      tasks: [],
      updatedAt: Date.now(),
      updatedById: '',
      updatedByEmail: ''
    };
    component.user = { uid: 'user-1', email: 'test@example.com' } as User;
    component.boards = [mockBoard];
    component.selectedBoardId = mockBoard.id;
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    const deleteSpy = vi.spyOn(kanbanService, 'deleteBoard').mockResolvedValue();

    await component.deleteSelectedBoard();

    expect(deleteSpy).toHaveBeenCalledWith(mockBoard, component.user);
    expect(component.boards).toHaveLength(0);
    expect(component.selectedBoardId).toBe('');
  });

  it('should allow the owner to delete a board even if the stored permission is not owner', async () => {
    const mockBoard: KanbanBoard = {
      id: 'board-1',
      name: 'Board Test',
      description: '',
      ownerId: 'user-1',
      ownerEmail: 'test@example.com',
      memberIds: ['user-1'],
      permission: 'editor',
      tasks: [],
      updatedAt: Date.now(),
      updatedById: '',
      updatedByEmail: ''
    };
    component.user = { uid: 'user-1', email: 'test@example.com' } as User;
    component.boards = [mockBoard];
    component.selectedBoardId = mockBoard.id;
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    const deleteSpy = vi.spyOn(kanbanService, 'deleteBoard').mockResolvedValue();

    await component.deleteSelectedBoard();

    expect(deleteSpy).toHaveBeenCalledWith(mockBoard, component.user);
    expect(component.boards).toHaveLength(0);
  });

  it('should prevent editors from deleting a board', async () => {
    const mockBoard: KanbanBoard = {
      id: 'board-1',
      name: 'Board Test',
      description: '',
      ownerId: 'owner-1',
      ownerEmail: 'owner@example.com',
      memberIds: ['owner-1', 'user-1'],
      permission: 'editor',
      tasks: [],
      updatedAt: Date.now(),
      updatedById: '',
      updatedByEmail: ''
    };
    component.user = { uid: 'user-1', email: 'test@example.com' } as User;
    component.boards = [mockBoard];
    component.selectedBoardId = mockBoard.id;
    const confirmSpy = vi.spyOn(window, 'confirm');
    const deleteSpy = vi.spyOn(kanbanService, 'deleteBoard');

    await component.deleteSelectedBoard();

    expect(confirmSpy).not.toHaveBeenCalled();
    expect(deleteSpy).not.toHaveBeenCalled();
    expect(component.selectedBoard).toBe(mockBoard);
  });
});

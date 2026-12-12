export type TaskStatus = 'TODO' | 'DOING' | 'DONE';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';

export interface Task {
  id: number;
  projectId: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  assigneeId: number | null;
  dueDate: string | null; 
  createdAt: string;      
}
export type NewTask = Omit<Task, 'id'>;
export type Role = 'OWNER' | 'MEMBER';


export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  ownerId: number;
}

export interface Membership {
  id: number;
  projectId: number;
  userId: number;
  role: Role;
}

export type MembershipWithProject = Membership & { project: Project };

export interface Comment {
  id: number;
  taskId: number;
  userId: number;
  body: string;
  createdAt: string;
}


export type CommentWithUser = Comment & { user: User };
import { DatePipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

export type UserRole = 'admin' | 'agent' | 'user';

export interface UserItem {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  active: boolean;
  created_at: string;
}

// TEMPORAL: datos de prueba. En la iteración 12 vienen del backend.
const MOCK_USERS: UserItem[] = [
  {
    id: 2,
    name: 'Ana Gómez',
    email: 'ana@helpdesk.local',
    role: 'agent',
    active: true,
    created_at: '2026-10-10T14:30:00Z',
  },
  {
    id: 1,
    name: 'Admin Principal',
    email: 'admin@helpdesk.local',
    role: 'admin',
    active: true,
    created_at: '2026-10-08T09:00:00Z',
  },
];

@Component({
  imports: [FormsModule, DatePipe],
  selector: 'app-users',
  styleUrl: './users.css',
  templateUrl: './users.html',
})
export class Users {
  users = signal<UserItem[]>(MOCK_USERS);

  name = '';
  email = '';
  role: UserRole = 'user';

  create() {
    const user: UserItem = {
      id: Date.now(), // TEMPORAL: el id real lo pondrá la base de datos
      name: this.name.trim(),
      email: this.email.trim(),
      role: this.role,
      active: true,
      created_at: new Date().toISOString(),
    };
    this.users.update((list) => [user, ...list]);
    this.name = '';
    this.email = '';
    this.role = 'user';
  }

  toggleActive(u: UserItem) {
    this.users.update((list) =>
      list.map((x) => (x.id === u.id ? { ...x, active: !x.active } : x)),
    );
  }

  remove(u: UserItem) {
    this.users.update((list) => list.filter((x) => x.id !== u.id));
  }
}
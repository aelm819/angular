import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Task } from '../../models/task.model';
import { AuthService } from '../../services/auth';
import { TasksService } from '../../services/tasks';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly tasksService = inject(TasksService);
  protected readonly tasks = signal<Task[]>([]);
  protected readonly errorMessage = signal<string | null>(null);

  cerrarSesion(): void {
    this.authService.logout();
    void this.router.navigate(['/auth']);
  }

  ngOnInit(): void {
    this.tasksService.getTasks().subscribe({
      next: (tasks) => {
        console.log('Tareas recibidas desde NestJS:', tasks);
        this.tasks.set(tasks);
      },
      error: () => this.errorMessage.set('No se pudieron cargar las tareas.'),
    });
  }
}

import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TaskComponent } from '../task/task.component';
import { NewTaskComponent } from './new-task/new-task.component';
import {type FormInputs } from './new-task/new-task.component';
import { TasksService } from './tasks-service';

interface Task {
  id: string;
  userId: string;
  title: string;
  summary: string;
  dueDate: string;
}

type Tasks = Task[];

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TaskComponent, NewTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent {
  @Input() name?: string;
  @Input() userid!: string;
  openForm = false;

 constructor(private tasksService:TasksService){

 }
  // ✅ PURE getter (no mutation)
  get selectedUserTasks(): Tasks {
    if (!this.userid) return [];
    return  this.tasksService.getUserTasks(this.userid)
  }

 
  // ✅ action method (no return)
  onComplete(id: string): void {
  //  = this.tasks.filter((task) => task.id !== id);
  }
  onOpenTaskForm() {
    this.openForm = true;
  }

  onCloseForm() {
    this.openForm = false;
  }
}

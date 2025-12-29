import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
 import { DatePipe } from '@angular/common';
import { TasksService } from '../tasks/tasks-service';
interface Task {
  userId: string
  id:string ,
  title: string,
  summary: string,
  dueDate: string,
}

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {
  
  @Input({required:true}) task! : Task


 private tasksService =  inject(TasksService)

  onComplete(){
    this.tasksService.removeTask(this.task.id)
}


 
}


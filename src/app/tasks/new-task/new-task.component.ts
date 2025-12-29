import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TasksService } from '../tasks-service';
export interface FormInputs {
  title: string;
  dueDate: string;
  summary: string;
}
@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css',
})
export class NewTaskComponent {
  enteredTitle = '';
  enteredDate = '';
  enteredSummry = '';
  @Input({ required: true }) userId!: string;
  @Output() add = new EventEmitter<FormInputs>();
  @Output() close = new EventEmitter<void>();

  private tasksService = inject(TasksService);

  onSubmit() {
    this.tasksService.addTask(
      {
        title: this.enteredTitle,
        summary: this.enteredSummry,
        dueDate: this.enteredDate,
      },
      this.userId
    );

    this.onCloseForm()
  }

  onCloseForm() {
    return this.close.emit();
  }
}

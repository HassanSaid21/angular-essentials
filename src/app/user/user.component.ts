import {
  Component,
  input,
  Input,
  computed,
  Output,
  EventEmitter,
  output,
} from '@angular/core';

interface User { name: string; avatar: string; id: string };
@Component({
  selector: 'app-user',
  standalone: true,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent {
  @Input({ required: true }) user!: User;
  @Input() selected!: boolean
  @Output() select = new EventEmitter<string>();
  
  get imagePath() {
    return 'assets/users/' + this.user.avatar;
  }
  onSelected() {

    return this.select.emit(this.user.id);
  }
}

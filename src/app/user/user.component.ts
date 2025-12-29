import {
  Component,
  input,
  Input,
  computed,
  Output,
  EventEmitter,
  output,
} from '@angular/core';

// type User = { name: string; avatar: string; id: string };
 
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
  //select  = output<string>()
  
  get imagePath() {
    return 'assets/users/' + this.user.avatar;
  }
  onSelected() {

    return this.select.emit(this.user.id);
  }

  // name =  input<string>()
  // avatar =  input<string>()
  // name  = input.required<string>()
  // avatar=  input.required<string>()
  // imagePath = computed(()=>'assets/users/' +  this.avatar())
}

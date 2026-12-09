import {Component, EventEmitter, Input, OnChanges, Output} from '@angular/core';
import {Todo} from '../../../todos/models/todo.model';
import {FormBuilder, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-todo',
  standalone: true,
  styleUrl: './ToDo.css',
  imports: [ReactiveFormsModule],
  templateUrl: './ToDo.html',
})


export class ToDo implements OnChanges {


  private fb: FormBuilder = new FormBuilder()
  editToDo = this.fb.group({
    text: {value: '', disabled: true},
    title: {value: '', disabled: true},

  });
  inEdit: boolean = false;
  @Input({required: true}) todo!: Todo;
  @Input({required: true}) updateTodo!: (todo: Todo) => void;
  @Input({required: true}) deleteToDo!: (id: Todo) => void;
  ngOnChanges(): void {
    if (!this.inEdit && this.todo) {
      this.editToDo.patchValue({
        title: this.todo.title,
        text: this.todo.description ?? ''
      });
    }
  }

  changeInEdit(){
    if(this.inEdit){
      const {title, text} = this.editToDo.getRawValue();
      this.updateTodo({...this.todo, title: title || '',
        description: text || ''
      })
      this.inEdit = false;
      this.editToDo.disable();
    }else{
      this.editToDo.patchValue({
        title: this.todo.title,
        text: this.todo.description ?? ''
      });
      this.editToDo.enable();
      this.inEdit = true;
    }
  }

  onDoneChange(event: Event): void {
    this.updateTodo(({...this.todo, done: (event.target as HTMLInputElement).checked}))
  }
}

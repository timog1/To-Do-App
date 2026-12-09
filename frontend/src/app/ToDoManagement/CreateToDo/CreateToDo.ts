import {Component, EventEmitter, Output} from '@angular/core';
import {FormBuilder, ReactiveFormsModule} from '@angular/forms';
import {CreateTodoRequest} from '../../todos/models/create-todo.request';

@Component({
  selector: 'app-createToDo',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './CreateToDo.html',
})


export class CreateToDo {
  @Output() createTodo = new EventEmitter<CreateTodoRequest>();

  private fb: FormBuilder = new FormBuilder()
  myForm = this.fb.group({
    text: "",
    title: "",

  });
  onSubmit(){
    this.createTodo.emit({
      title: this.myForm.value.title || '',
      description: this.myForm.value.text || '',
    });
  }


}

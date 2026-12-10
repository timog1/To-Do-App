import {Component, EventEmitter, Input, Output} from '@angular/core';
import {FormBuilder, ReactiveFormsModule} from '@angular/forms';
import {CreateTodoRequest} from '../../todos/models/create-todo.request';
import {ErrorMessage} from '../ErrorMessage/ErrorMessage';

@Component({
  selector: 'app-createToDo',
  standalone: true,
  imports: [ReactiveFormsModule, ErrorMessage],
  templateUrl: './CreateToDo.html',
  styleUrl: './CreateToDo.css'
})


export class CreateToDo {
  @Output() createTodo = new EventEmitter<CreateTodoRequest>();
  @Input() errorMessage: string | null = null;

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

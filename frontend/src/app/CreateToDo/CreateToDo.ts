import {Component} from '@angular/core';
import {FormBuilder, ReactiveFormsModule} from '@angular/forms';
import {ToDosAnzeige} from '../ToDosAnzeige/ToDosAnzeige';
import {TodosFacade} from '../todos/todos-facade.service';
import {CreateTodoRequest} from '../todos/models/create-todo.request';

@Component({
  selector: 'app-createToDo',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './CreateToDo.html',
})


export class CreateToDo {
  constructor(private todosFacade: TodosFacade) {}
  private fb: FormBuilder = new FormBuilder()
  myForm = this.fb.group({
    text: "",
    title: "",

  });
  onSubmit(){
    console.log(this.myForm.value);
    this.submitToDo(this.myForm.value.text || "", this.myForm.value.title || "")

  }
  submitToDo(text: string, title: string){
    const testTodo = {

      title: title,
      description: text,
      done: false
    } satisfies CreateTodoRequest;

    this.todosFacade.postToDos(testTodo).subscribe({
      next: data => console.log('Todo created:', data),
      error: err => console.error('Todo error:', err)
    });
  }


}

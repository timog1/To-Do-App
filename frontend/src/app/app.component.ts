import { Component } from '@angular/core';
import { ToDoManagement } from './ToDoManagement/ToDoManagement';

@Component({
  selector: 'app-clicker',
  standalone: true,
  imports: [ToDoManagement],
  templateUrl: './app.component.html',
})


export class AppComponent {}

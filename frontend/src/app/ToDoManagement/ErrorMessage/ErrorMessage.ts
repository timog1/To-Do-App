import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-error-message',
  standalone: true,
  templateUrl: './ErrorMessage.html',
})
export class ErrorMessage {
  @Input() errorMessage: string | null = null;
}
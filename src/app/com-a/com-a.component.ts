import { Component } from '@angular/core';
import { MessageService } from '../services/message.service';

@Component({
  selector: 'app-com-a',
  templateUrl: './com-a.component.html',
  styleUrls: ['./com-a.component.css']
})
export class ComAComponent {
  constructor(private messageService: MessageService) {}

  send() {
    this.messageService.sendMessage("Hello from A!");
  }
}

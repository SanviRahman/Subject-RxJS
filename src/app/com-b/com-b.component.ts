import { Component } from '@angular/core';
import { MessageService } from '../services/message.service';

@Component({
  selector: 'app-com-b',
  templateUrl: './com-b.component.html',
  styleUrls: ['./com-b.component.css']
})
export class ComBComponent {
  message: string = "";

  constructor(private messageService: MessageService) { }

  ngOnInit() {
    this.messageService.message$.subscribe(msg => {
      this.message = msg;
    });
  }
}

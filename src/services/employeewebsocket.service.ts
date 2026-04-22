import {
  WebSocketGateway,
  WebSocketServer
} from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: true
})
export class EmployeeWebsocketService {
  @WebSocketServer()
  server!: Server;

  sendNotification(data: any) {
    console.log("Sending notif....");
    this.server.emit('employee_updated', data);
  }
}
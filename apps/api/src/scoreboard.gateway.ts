import { WebSocketGateway, WebSocketServer, SubscribeMessage, MessageBody, OnGatewayConnection } from "@nestjs/websockets";
import { Server, Socket } from "socket.io";

@WebSocketGateway({ cors: { origin: true, credentials: true }, transports: ["websocket", "polling"] })
export class ScoreboardGateway implements OnGatewayConnection {
  @WebSocketServer() server!: Server;

  handleConnection(client: Socket) {
    client.emit("scoreboard:connection", { connected: true, service: "MATIX TV BROADCAST" });
  }

  @SubscribeMessage("scoreboard:update")
  handleScoreboardUpdate(@MessageBody() state: unknown) {
    this.server.emit("scoreboard:state", state);
    return { received: true };
  }
}

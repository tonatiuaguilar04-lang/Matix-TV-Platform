import { WebSocketGateway, WebSocketServer, SubscribeMessage, MessageBody, OnGatewayConnection } from "@nestjs/websockets";
import { Server, Socket } from "socket.io";

@WebSocketGateway({ cors: { origin: true, credentials: true }, transports: ["websocket", "polling"] })
export class ScoreboardGateway implements OnGatewayConnection {
  @WebSocketServer() server!: Server;
  private currentState: unknown = null;

  handleConnection(client: Socket) {
    client.emit("scoreboard:connection", { connected: true, service: "MATIX TV BROADCAST" });
    if (this.currentState) client.emit("scoreboard:state", this.currentState);
  }

  @SubscribeMessage("scoreboard:update")
  handleScoreboardUpdate(@MessageBody() state: unknown) {
    this.currentState = state;
    this.server.emit("scoreboard:state", state);
    return { received: true };
  }
}

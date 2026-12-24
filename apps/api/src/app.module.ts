import { Module } from "@nestjs/common";
import { HealthController } from "./health.controller";
import { ScoreboardGateway } from "./scoreboard.gateway";

@Module({ controllers: [HealthController], providers: [ScoreboardGateway] })
export class AppModule {}

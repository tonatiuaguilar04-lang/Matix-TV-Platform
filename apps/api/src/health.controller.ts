import { Controller, Get } from "@nestjs/common";

@Controller("health")
export class HealthController {
  @Get()
  getHealth() {
    return {
      service: "matix-tv-api",
      status: "ok",
      version: "1.0.0",
      season: "2027.1",
      timestamp: new Date().toISOString()
    };
  }
}

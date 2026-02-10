import { Controller } from '@nestjs/common';
import { MessagePattern, EventPattern, Payload } from '@nestjs/microservices';
import { Logger } from '@nestjs/common';

@Controller()
export class CommunicationController {
  private readonly logger = new Logger(CommunicationController.name);

  @EventPattern('user_created')
  handleUserCreated(@Payload() data: Record<string, unknown>): void {
    this.logger.log(`Received user_created event: ${JSON.stringify(data)}`);
  }

  @MessagePattern({ cmd: 'get_status' })
  getStatus(@Payload() data: Record<string, unknown>): { status: string } {
    this.logger.log(`Received get_status request: ${JSON.stringify(data)}`);
    return { status: 'Service is up and running' };
  }
}

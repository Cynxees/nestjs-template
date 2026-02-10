import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Injectable()
export class CommunicationService {
  constructor(
    @Inject('MESSAGE_SERVICE') private readonly client: ClientProxy,
  ) {}

  sendMessage<T>(pattern: string, data: T): Observable<void> {
    return this.client.emit(pattern, data);
  }

  sendRequest<T, R>(pattern: string | object, data: T): Observable<R> {
    return this.client.send<R>(pattern, data);
  }
}

import { Inject, Injectable } from '@nestjs/common';
import { OrderCreatedEvent } from './events/order-created.event';
import { ClientKafka } from '@nestjs/microservices';
import { GetUserRequestDto } from './dtos/get-user-request.dto';

@Injectable()
export class AppService {
  constructor(
    @Inject('AUTH_SERVICE') private readonly authClient: ClientKafka,
  ) {}
  handleCreateOrder(value: OrderCreatedEvent) {
    console.log('Order created event received:', value);
    this.authClient
      .send('get_user', new GetUserRequestDto(value.userId))
      .subscribe((user) => {
        console.log('Billing user: ', user);
      });
  }
}

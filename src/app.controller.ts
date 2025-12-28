import { Body, Controller, Get, Post } from '@nestjs/common';
import { PushNotificationsService } from './push-notifications/push-notifications.service';

@Controller()
export class AppController {
  constructor(
    private readonly pushNotificationsService: PushNotificationsService,
  ) {}

  // @Get()
  // getHello() {
  //   return this.appService.getHello();
  // }

  @Post('/send-notification')
  sendNotification(
    @Body() body: { to: string[] }
  ) {
    // const toTokens = ['ExponentPushToken[39G0tFG9sdJIE2QXrXxYyt]'];
    this.pushNotificationsService.sendNotification(body.to);
  }
}

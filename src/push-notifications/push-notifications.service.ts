import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { Expo, ExpoPushMessage, ExpoPushTicket } from 'expo-server-sdk';

@Injectable()
export class PushNotificationsService {
  private expo = new Expo({
    // accessToken: process.env.EXPO_ACCESS_TOKEN,
    useFcmV1: true,
  });

    async sendNotification(toTokens: string[]) {
        const areExpoToken = toTokens.every(Expo.isExpoPushToken);

        if (!areExpoToken) {
        throw new BadRequestException('Invalid expo push tokens');
        }

        const messages: ExpoPushMessage[] = toTokens.map((token) => ({
        to: token,
        sound: 'default',
        body: 'This is a test notification form my backend',
        title: 'Hola titulo',
        data: { chatId: 'XYZ-456' },
        }));

        const chunks = this.expo.chunkPushNotifications(messages);
         const tickets: ExpoPushTicket[] = [];

        for (const chunk of chunks) {
        try {
            const ticketChunk = await this.expo.sendPushNotificationsAsync(chunk);
            tickets.push(...ticketChunk);
        } catch (error) {
            console.log(error);
            throw new InternalServerErrorException(
            'Error sending push notification chunks',
            );
        }
        }

        return {
        done: true,
        };
    }
}

import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { KieController } from './kie.controller';
import { KieService } from './kie.service';

@Module({
  imports: [
    HttpModule.registerAsync({
      imports: [ConfigModule],
      inject: [],
      useFactory: () => ({
        baseURL: process.env.KIE_API_BASE_URL || 'https://api.kie.ai',
        headers: {
          'Authorization': `Bearer ${process.env.KIE_API_KEY}`,
          'Content-Type': 'application/json',
        },
        timeout: 30000,
      }),
    }),
  ],
  controllers: [KieController],
  providers: [KieService],
  exports: [KieService],
})
export class KieModule {}

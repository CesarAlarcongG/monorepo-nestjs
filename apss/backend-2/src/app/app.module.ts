import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OrgLoggerModule } from '@org/logger';

@Module({
  imports: [OrgLoggerModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

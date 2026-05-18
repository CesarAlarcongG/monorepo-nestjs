import { Body, Controller, Get, UseInterceptors } from '@nestjs/common';
import { AppService } from './app.service';
import { LoggerInterceptor } from '@org/logger';

interface InputController {
  texto: string;
}

@Controller()
@UseInterceptors(LoggerInterceptor)
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getData(@Body() input: InputController) {
    console.log(input);

    return this.appService.getData();
  }
}

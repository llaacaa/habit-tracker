import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { HabitsModule } from './habits/habits.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    HabitsModule,
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configSerive: ConfigService) => ({
        type: 'postgres',
        host: configSerive.getOrThrow('DB_HOST'),
        port: Number(configSerive.getOrThrow('DB_PORT')),
        database: configSerive.getOrThrow('DB_NAME'),
        username: configSerive.getOrThrow('DB_USER'),
        password: configSerive.getOrThrow('DB_PASSWORD'),
        autoLoadEntities: true,
        synchronize: true
      }),
      inject: [ConfigService]
    })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  constructor() { }
}

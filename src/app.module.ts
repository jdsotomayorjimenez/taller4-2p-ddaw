import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FotosModule } from './fotos/fotos.module.js';
import { AlbumesModule } from './albumes/albumes.module.js';
import { AuthModule } from './auth/auth.module.js';
import { opcionesBD } from './config/database.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: () => opcionesBD(),
    }),
    FotosModule,
    AlbumesModule,
    AuthModule,
  ],
})
export class AppModule {}

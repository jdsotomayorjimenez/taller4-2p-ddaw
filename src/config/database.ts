import { fileURLToPath } from 'node:url';
import type { DataSourceOptions } from 'typeorm';
import { Album } from '../albumes/entities/albumes.entity.js';
import { Etiqueta } from '../fotos/entities/etiqueta.entity.js';
import { Foto } from '../fotos/entities/foto.entity.js';
import { Usuario } from '../usuarios/entities/usuario.entity.js';

export function opcionesBD(env = process.env): DataSourceOptions {
  const produccion = env.NODE_ENV === 'production';
  const url = env.DATABASE_URL?.trim();

  return {
    type: 'postgres',
    ...(url
      ? { url, ssl: true }
      : {
          host: env.DB_HOST,
          port: Number(env.DB_PORT ?? 5432),
          username: env.DB_USER,
          password: env.DB_PASSWORD,
          database: env.DB_NAME,
        }),
    entities: [Album, Etiqueta, Foto, Usuario],
    migrations: [fileURLToPath(new URL('../migrations/*.js', import.meta.url))],
    synchronize: !produccion,
    migrationsRun: produccion,
  };
}

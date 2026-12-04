import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../dist/app.module.js';
import { configurarApp } from '../dist/app.setup.js';

describe('API de fotos (e2e)', () => {
  let app: INestApplication | undefined;
  let api: ReturnType<typeof request>;
  let token: string;

  beforeAll(async () => {
    const modulo = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = modulo.createNestApplication();
    configurarApp(app);
    await app.init();
    api = request(app.getHttpServer());

    const inicio = await api.post('/api/auth/login')
      .send({ email: 'admin@album.com', password: 'Admin12345' })
      .expect(200);
    token = inicio.body.access_token;
    expect(token).toEqual(expect.any(String));
  });

  afterAll(async () => {
    await app?.close();
  });

  it('lista fotos con paginación', async () => {
    const respuesta = await api.get('/api/fotos').query({ page: 2, limit: 3 }).expect(200);
    expect(respuesta.body).toMatchObject({ page: 2, limit: 3 });
    expect(respuesta.body.total).toBeGreaterThan(3);
    expect(respuesta.body.data).toHaveLength(3);
  });

  it('responde 404 al consultar una foto inexistente', () =>
    api.get('/api/fotos/999999').expect(404));

  it('responde 401 al crear una foto sin token', () =>
    api.post('/api/fotos').send({}).expect(401));

  it('responde 400 al enviar datos inválidos', async () => {
    const respuesta = await api.post('/api/fotos')
      .auth(token, { type: 'bearer' })
      .send({ titulo: '', calificacion: 9, ruta: 'no-es-url' })
      .expect(400);
    expect(respuesta.body.message).toEqual(expect.arrayContaining([
      'El título es obligatorio',
      'La calificación no puede superar 5',
      'La ruta debe ser una URL válida',
    ]));
  });

  it('crea y elimina una foto con el token del administrador', async () => {
    const { body: foto } = await api.post('/api/fotos')
      .auth(token, { type: 'bearer' })
      .send({ titulo: 'Foto e2e', calificacion: 4, ruta: 'https://picsum.photos/id/10/600/400' })
      .expect(201);

    try {
      await api.get(`/api/fotos/${foto.id}`).expect(200);
    } finally {
      await api.delete(`/api/fotos/${foto.id}`).auth(token, { type: 'bearer' }).expect(204);
    }
    await api.get(`/api/fotos/${foto.id}`).expect(404);
  });
});

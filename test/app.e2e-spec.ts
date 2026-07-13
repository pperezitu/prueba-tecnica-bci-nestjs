import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('App E2E (root)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET / (root)', () => {
    it('should return 200 OK', () => {
      return request(app.getHttpServer())
        .get('/')
        .expect(200);
    });

    it('should return HTML response', () => {
      return request(app.getHttpServer())
        .get('/')
        .expect('Content-Type', /html/);
    });

    it('should return welcome page with server info', () => {
      return request(app.getHttpServer())
        .get('/')
        .expect(200)
        .expect((res) => {
          expect(res.text).toContain('Servidor en línea');
          expect(res.text).toContain('NestJS Backend for Frontend');
        });
    });

    it('should include endpoints section', () => {
      return request(app.getHttpServer())
        .get('/')
        .expect(200)
        .expect((res) => {
          expect(res.text).toContain('Endpoints Disponibles');
          expect(res.text).toContain('/api/v1/elements');
        });
    });
  });
});

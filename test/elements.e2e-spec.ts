import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Elements E2E', () => {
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

  describe('GET /api/v1/elements', () => {
    it('should return 200 OK', () => {
      return request(app.getHttpServer())
        .get('/api/v1/elements')
        .expect(200);
    });

    it('should return JSON response', () => {
      return request(app.getHttpServer())
        .get('/api/v1/elements')
        .expect('Content-Type', /json/);
    });

    it('should return all elements', () => {
      return request(app.getHttpServer())
        .get('/api/v1/elements')
        .expect(200)
        .expect((res) => {
          expect(res.body.success).toBe(true);
          expect(Array.isArray(res.body.data)).toBe(true);
          expect(res.body.data.length).toBe(9);
          expect(res.body.count).toBe(9);
        });
    });

    it('should return correct response structure', () => {
      return request(app.getHttpServer())
        .get('/api/v1/elements')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('success');
          expect(res.body).toHaveProperty('data');
          expect(res.body).toHaveProperty('count');
        });
    });

    it('should return Luffy as first element', () => {
      return request(app.getHttpServer())
        .get('/api/v1/elements')
        .expect(200)
        .expect((res) => {
          expect(res.body.data[0].name).toBe('Monkey D Luffy');
          expect(res.body.data[0].job).toBe('Captain');
        });
    });

    it('should return Brook as last element', () => {
      return request(app.getHttpServer())
        .get('/api/v1/elements')
        .expect(200)
        .expect((res) => {
          expect(res.body.data[8].name).toBe('Brook');
          expect(res.body.data[8].job).toBe('Musician');
        });
    });
  });
});

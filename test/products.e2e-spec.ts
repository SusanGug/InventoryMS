import request from 'supertest';
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { AppModule } from '../src/app.module';

describe('ProductsController (e2e)', () => {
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

  it('/api/products/scan (GET) should fetch product by barcode', async () => {
    const barcode = '9876543210';
    const response = await request(app.getHttpServer())
      .get(`/api/products/scan?barcode=${barcode}`)
      .expect(200);
    expect(response.body).toHaveProperty('product_id');
    expect(response.body).toHaveProperty('name');
    expect(response.body).toHaveProperty('stock');
    expect(response.body).toHaveProperty('location');
  });
});

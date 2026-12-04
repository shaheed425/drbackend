process.env.NODE_ENV = 'test';
import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app.js';

describe('STRIDE - Dr. George Joseph Backend REST API Suite', () => {
  let adminToken = '';

  before(async () => {
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/stride_db');
    }
  });

  after(async () => {
    await mongoose.connection.close();
  });

  describe('1. System & SEO Endpoints', () => {
    it('GET /api/health should return 200 OK', async () => {
      const res = await request(app).get('/api/health');
      assert.equal(res.status, 200);
      assert.equal(res.body.status, 'ok');
      assert.ok(res.body.service.includes('STRIDE'));
    });

    it('GET /sitemap.xml should return valid XML sitemap', async () => {
      const res = await request(app).get('/sitemap.xml');
      assert.equal(res.status, 200);
      assert.match(res.headers['content-type'], /xml/);
      assert.ok(res.text.includes('urlset'));
      assert.ok(res.text.includes('/services/'));
    });

    it('GET /robots.txt should return robots instructions', async () => {
      const res = await request(app).get('/robots.txt');
      assert.equal(res.status, 200);
      assert.ok(res.text.includes('User-agent'));
      assert.ok(res.text.includes('Disallow: /admin'));
    });
  });

  describe('2. Public Endpoints', () => {
    it('GET /api/public/profile should return Dr. George Joseph profile', async () => {
      const res = await request(app).get('/api/public/profile');
      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.equal(res.body.profile.name, 'Dr. George Joseph');
      assert.ok(res.body.profile.registrationNumber.includes('118857'));
    });

    it('GET /api/public/home should return full homepage bundle', async () => {
      const res = await request(app).get('/api/public/home');
      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.ok(res.body.services.length > 0);
      assert.ok(res.body.home.heroHeadline);
    });

    it('GET /api/public/services should return active services', async () => {
      const res = await request(app).get('/api/public/services');
      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.equal(Array.isArray(res.body.services), true);
      assert.equal(res.body.count, 8);
    });

    it('GET /api/public/services/knee-arthroscopy should return service detail', async () => {
      const res = await request(app).get('/api/public/services/knee-arthroscopy');
      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.equal(res.body.service.slug, 'knee-arthroscopy');
      assert.ok(res.body.service.faqs.length > 0);
    });

    it('GET /api/public/blogs should return published articles', async () => {
      const res = await request(app).get('/api/public/blogs');
      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.equal(Array.isArray(res.body.blogs), true);
    });

    it('POST /api/public/enquiries should reject incomplete submission without privacy consent', async () => {
      const res = await request(app)
        .post('/api/public/enquiries')
        .send({
          fullName: 'Test Patient',
          phone: '+91 99999 88888',
        });
      assert.equal(res.status, 400);
      assert.equal(res.body.success, false);
    });

    it('POST /api/public/enquiries should accept valid consultation enquiry', async () => {
      const res = await request(app)
        .post('/api/public/enquiries')
        .send({
          fullName: 'Rahul Sharma',
          phone: '+91 98470 55443',
          email: 'rahul.sharma@example.com',
          preferredLocation: 'MOSC Medical College Hospital, Kolenchery',
          preferredDate: '2026-12-05',
          preferredTime: 'Morning (09:00 AM - 01:00 PM)',
          message: 'Enquiry for knee ligament consultation.',
          privacyConsent: true,
        });
      assert.equal(res.status, 201);
      assert.equal(res.body.success, true);
      assert.ok(res.body.enquiryId);
    });
  });

  describe('3. Admin Authentication & Protected Endpoints', () => {
    it('POST /api/admin/auth/login should fail with invalid credentials', async () => {
      const res = await request(app)
        .post('/api/admin/auth/login')
        .send({
          email: 'admin@strideortho.com',
          password: 'IncorrectPassword!',
        });
      assert.equal(res.status, 401);
      assert.equal(res.body.success, false);
    });

    it('POST /api/admin/auth/login should succeed with valid credentials', async () => {
      const res = await request(app)
        .post('/api/admin/auth/login')
        .send({
          email: 'admin@strideortho.com',
          password: 'AdminPassword2026!',
        });
      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.ok(res.body.token);
      assert.ok(res.headers['set-cookie']);
      adminToken = res.body.token;
    });

    it('GET /api/admin/dashboard/stats should require authentication', async () => {
      const res = await request(app).get('/api/admin/dashboard/stats');
      assert.equal(res.status, 401);
    });

    it('GET /api/admin/dashboard/stats should succeed with Bearer token', async () => {
      const res = await request(app)
        .get('/api/admin/dashboard/stats')
        .set('Authorization', `Bearer ${adminToken}`);
      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.equal(res.body.stats.publishedServices, 8);
      assert.ok(res.body.stats.totalEnquiries > 0);
    });

    it('GET /api/admin/enquiries should return enquiries CRM list', async () => {
      const res = await request(app)
        .get('/api/admin/enquiries')
        .set('Authorization', `Bearer ${adminToken}`);
      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.equal(Array.isArray(res.body.enquiries), true);
    });
  });
});

import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { AdminService } from './admin.service';

describe('AdminService', () => {
  let service: AdminService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AdminService, provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AdminService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('envia o filtro de assinantes Pro para a listagem de usuários', () => {
    service.listarUsuarios({ plano: 'PRO' }).subscribe();

    const request = httpTesting.expectOne((req) => req.url.endsWith('/admin/usuarios'));
    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('plano')).toBe('PRO');
    request.flush({ items: [], page: 0, pageSize: 20, totalItems: 0, totalPages: 0 });
  });
});

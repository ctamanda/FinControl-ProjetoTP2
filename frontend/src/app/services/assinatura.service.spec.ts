import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { AssinaturaService } from './assinatura.service';

describe('AssinaturaService', () => {
  let service: AssinaturaService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AssinaturaService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(AssinaturaService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('deve listar planos', () => {
    service.listarPlanos().subscribe();
    const req = httpMock.expectOne(req => req.url.includes('/planos'));
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });

  it('deve iniciar checkout', () => {
    service.iniciarCheckout().subscribe();
    const req = httpMock.expectOne(req => req.url.endsWith('/assinaturas/checkout'));
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toBeNull();
    req.flush({ init_point: 'https://www.mercadopago.com.br/checkout' });
  });

  it('deve confirmar pagamento e atualizar a assinatura atual', () => {
    const assinatura = {
      id: 4,
      plano: { id: 2, nome: 'Pro', valorMensal: 29.9 },
      status: 'ATIVA',
      dataInicio: '2026-12-12',
    };

    service.confirmarPagamento().subscribe((resposta) => {
      expect(resposta).toEqual(assinatura);
      expect(service.assinaturaAtual()).toEqual(assinatura);
    });

    const req = httpMock.expectOne(req => req.url.endsWith('/assinaturas/confirmar'));
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toBeNull();
    req.flush(assinatura);
  });

  it('deve fazer upgrade', () => {
    service.fazerUpgrade(2).subscribe();
    const req = httpMock.expectOne(req => req.url.includes('/assinaturas/upgrade/2'));
    expect(req.request.method).toBe('POST');
    req.flush({});
  });
});
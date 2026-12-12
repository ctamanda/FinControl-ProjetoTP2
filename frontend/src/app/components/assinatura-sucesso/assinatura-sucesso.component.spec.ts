import { HttpErrorResponse } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';
import { AssinaturaService } from '../../services/assinatura.service';
import { AssinaturaSucessoComponent } from './assinatura-sucesso.component';

describe('AssinaturaSucessoComponent', () => {
  let fixture: ComponentFixture<AssinaturaSucessoComponent>;
  let mockService: { confirmarPagamento: ReturnType<typeof vi.fn> };

  const assinaturaPro = {
    id: 4,
    plano: { id: 2, nome: 'Pro', valorMensal: 29.9 },
    status: 'ATIVA',
    dataInicio: '2026-12-12',
  };

  beforeEach(async () => {
    mockService = {
      confirmarPagamento: vi.fn().mockReturnValue(of(assinaturaPro)),
    };

    await TestBed.configureTestingModule({
      imports: [AssinaturaSucessoComponent],
      providers: [
        { provide: AssinaturaService, useValue: mockService },
        provideRouter([]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AssinaturaSucessoComponent);
  });

  it('confirma o pagamento ao carregar e exibe sucesso para Pro ativo', () => {
    fixture.detectChanges();

    expect(mockService.confirmarPagamento).toHaveBeenCalledOnce();
    expect(fixture.nativeElement.textContent).toContain(
      'Pagamento aprovado! Seu plano Pro está ativo.'
    );
    expect(fixture.nativeElement.querySelector('a[href="/dashboard"]')).not.toBeNull();
  });

  it('exibe erro quando a API informa que o pagamento não foi aprovado', () => {
    mockService.confirmarPagamento.mockReturnValue(
      of({ ...assinaturaPro, status: 'PENDENTE' })
    );

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(
      'O pagamento ainda não foi aprovado. Tente novamente mais tarde.'
    );
  });

  it('exibe a mensagem retornada pela API quando a confirmação falha', () => {
    mockService.confirmarPagamento.mockReturnValue(
      throwError(() => new HttpErrorResponse({
        status: 402,
        error: { detail: 'Pagamento pendente.' },
      }))
    );

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Pagamento pendente.');
  });
});

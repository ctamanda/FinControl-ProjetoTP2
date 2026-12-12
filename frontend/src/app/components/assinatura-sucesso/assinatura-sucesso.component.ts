import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { mensagemDeErro } from '../../core/api';
import { Assinatura } from '../../models/assinatura.model';
import { AssinaturaService } from '../../services/assinatura.service';

@Component({
  selector: 'app-assinatura-sucesso',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './assinatura-sucesso.component.html',
  styleUrl: './assinatura-sucesso.component.css',
})
export class AssinaturaSucessoComponent implements OnInit {
  private readonly assinaturaService = inject(AssinaturaService);

  readonly carregando = signal(false);
  readonly erro = signal<string | null>(null);
  readonly pagamentoConfirmado = signal(false);

  ngOnInit(): void {
    this.confirmarPagamento();
  }

  confirmarPagamento(): void {
    this.carregando.set(true);
    this.erro.set(null);
    this.pagamentoConfirmado.set(false);

    this.assinaturaService.confirmarPagamento().subscribe({
      next: (assinatura: Assinatura) => {
        this.carregando.set(false);

        const proAtivo =
          assinatura.plano?.nome.toLowerCase() === 'pro' &&
          assinatura.status.toUpperCase() === 'ATIVA';

        if (proAtivo) {
          this.pagamentoConfirmado.set(true);
        } else {
          this.erro.set('O pagamento ainda não foi aprovado. Tente novamente mais tarde.');
        }
      },
      error: (error) => {
        this.carregando.set(false);
        this.erro.set(
          mensagemDeErro(error, 'Não foi possível confirmar o pagamento. Tente novamente mais tarde.')
        );
      },
    });
  }
}

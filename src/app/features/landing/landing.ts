import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type StatusImovel = 'disponivel' | 'ocupado' | 'manutencao' | 'reservado';

interface Imovel {
  codigo: string;
  denominacao: string;
  local: string;
  status: StatusImovel;
  locadores: string[];
}

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './landing.html',
  styleUrls: ['./landing.scss']
})
export class LandingComponent {
  // Estados de UI
  mostrarVoltar = false;
  wizardAberto = false;
  documentationAberta = false;

  // Hero / busca
  abaAtiva: 'locacao' | 'cessao' | 'comodato' = 'locacao';
  licitacaoAtiva = false;

  // Formulário rápido (hero)
  form = {
    selecaoSolicitacao: '',
    pessoa: '',
    finalidade: ''
  };

  // Resultados / tabela
  mostrarResultados = false;
  carregando = false;

  searchText = '';
  statusFiltro: '' | StatusImovel = '';
  itemsPerPage = 10;
  currentPage = 1;
  totalPages = 1;

  resultados: Imovel[] = [];
  pagina: Imovel[] = [];

  // --- Ações de topo / navegação ---
  voltarAoPortal(): void {
    // Ajuste para a navegação real via Router, se houver
    // this.router.navigate(['/']);
    window.history.back();
  }

  // --- Hero / tabs ---
  setAba(tab: 'locacao' | 'cessao' | 'comodato'): void {
    this.abaAtiva = tab;
  }

  toggleLicitacao(): void {
    this.licitacaoAtiva = !this.licitacaoAtiva;
  }

  acaoIniciarWizard(): void {
    // Validação mínima de seleção antes de abrir o wizard (opcional)
    this.wizardAberto = true;
    this.mostrarVoltar = true;
  }

  fecharWizard(): void {
    this.wizardAberto = false;
  }

  // --- Documentação (segundo modal, se necessário) ---
  abrirDocumentacao(): void {
    this.documentationAberta = true;
  }

  fecharDocumentacao(): void {
    this.documentationAberta = false;
  }

  // --- Busca / Tabela ---
  limparFiltros(): void {
    this.searchText = '';
    this.statusFiltro = '';
    this.itemsPerPage = 10;
    this.currentPage = 1;
    this.resultados = [];
    this.pagina = [];
    this.mostrarResultados = false;
    this.totalPages = 1;
  }

  buscarImoveis(): void {
    this.carregando = true;
    this.mostrarResultados = true;
    this.currentPage = 1;

    // Simula busca assíncrona
    setTimeout(() => {
      // Mock de resultados (troque por chamada de serviço futuramente)
      const base: Imovel[] = Array.from({ length: 56 }).map((_, i) => ({
        codigo: `IMV-${(1000 + i).toString()}`,
        denominacao: `Unidade ${i + 1}`,
        local: ['Curitiba/PR', 'São Paulo/SP', 'Brasília/DF', 'Recife/PE'][i % 4],
        status: (['disponivel', 'ocupado', 'manutencao', 'reservado'] as StatusImovel[])[i % 4],
        locadores: i % 3 === 0 ? ['João Ltda'] : ['ACME Inc.', 'Beta S/A'].slice(0, (i % 2) + 1)
      }));

      // Aplica filtros simples no mock
      const texto = this.searchText.trim().toLowerCase();
      const filtrados = base.filter(b => {
        const textoOk = !texto || [b.codigo, b.denominacao, b.local].some(t => t.toLowerCase().includes(texto));
        const statusOk = !this.statusFiltro || b.status === this.statusFiltro;
        return textoOk && statusOk;
      });

      this.resultados = filtrados;
      this.totalPages = Math.max(1, Math.ceil(this.resultados.length / this.itemsPerPage));
      this.atualizarPagina();
      this.carregando = false;
    }, 400);
  }

  changeItemsPerPage(): void {
    this.currentPage = 1;
    this.totalPages = Math.max(1, Math.ceil(this.resultados.length / this.itemsPerPage));
    this.atualizarPagina();
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.atualizarPagina();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.atualizarPagina();
    }
  }

  private atualizarPagina(): void {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.pagina = this.resultados.slice(start, end);
  }

  // --- Formulário final (exemplo) ---
  cancelarSolicitacao(): void {
    this.form = { selecaoSolicitacao: '', pessoa: '', finalidade: '' };
    this.licitacaoAtiva = false;
  }
}

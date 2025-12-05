import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { register } from 'swiper/element/bundle';
import { Produto } from '../../services/produto';



register();

type Categoria = 'OUTLET' | 'DESTAQUES' | 'FEMININO' | 'MASCULINO' | 'INFANTIL';

interface ProdutoCard {
  id: number;
  descricao: string;
  preco: number;
  categoria: Categoria;
  imagemUrl?: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatTabsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {

  constructor(private produtoService: Produto) {}

  termoBusca = '';
  loading = true;

  categorias: Categoria[] = [
    'OUTLET', 'DESTAQUES', 'FEMININO', 'MASCULINO', 'INFANTIL'
  ];

  categoriaSelecionada: Categoria = 'OUTLET';

  produtos: ProdutoCard[] = [];

  breakpoints = {
    320: { slidesPerView: 1, spaceBetween: 10 },
    600: { slidesPerView: 2, spaceBetween: 20 },
    900: { slidesPerView: 3, spaceBetween: 30 },
    1200: { slidesPerView: 4, spaceBetween: 30 },
  };

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos() {
    this.loading = true;

    this.produtoService.listar().subscribe({
      next: (dados: any[]) => {

        // MAPEANDO DO MODELO REAL DO BACKEND → MODELO USADO NA TELA
        this.produtos = dados.map((p) => ({
          id: p.idProduto,
          descricao: p.nome,
          preco: p.preco,
          categoria: this.mapCategoriaBackend(p.categoria?.nome),
          imagemUrl: p.imagemUrl
        }));

        this.loading = false;
        console.log('Produtos carregados:', this.produtos);
      },
      error: (err: any) => {
        this.loading = false;
        console.error('Erro ao carregar produtos', err);
      }
    });
  }

  /**
   * Transforma categorias do backend em categorias da sua UI
   */
  private mapCategoriaBackend(nome: string | undefined): Categoria {

    if (!nome) return 'OUTLET';

    const nomeLower = nome.toLowerCase();

    if (nomeLower.includes('casaco')) return 'DESTAQUES';
    if (nomeLower.includes('vestido')) return 'FEMININO';
    if (nomeLower.includes('camisa')) return 'MASCULINO';
    if (nomeLower.includes('infantil')) return 'INFANTIL';

    return 'OUTLET';
  }

  // FILTRO DE BUSCA
  get produtosFiltrados(): ProdutoCard[] {
    return this.produtos.filter(
      (p) =>
        p.categoria === this.categoriaSelecionada &&
        (this.termoBusca
          ? p.descricao.toLowerCase().includes(this.termoBusca.toLowerCase())
          : true)
    );
  }

  selecionarCategoria(categoria: Categoria) {
    this.categoriaSelecionada = categoria;
  }

  limparBusca() {
    this.termoBusca = '';
  }

  pesquisar() {
    console.log('Buscar:', this.termoBusca);
  }
}

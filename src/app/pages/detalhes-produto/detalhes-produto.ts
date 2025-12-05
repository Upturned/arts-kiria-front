import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { FormsModule } from '@angular/forms';

interface ProdutoDetalhe {
  id: number;
  nome: string;
  descricao: string;
  codigo: string;
  cores: string[];
  tamanhos: string[];
  imagemUrl: string;
  guiaTamanhoTexto: string;
}

@Component({
  selector: 'app-detalhes-produto',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatButtonModule,
    MatToolbarModule,
    FormsModule
  ],
  templateUrl: './detalhes-produto.html',
  styleUrl: './detalhes-produto.scss',
})
export class DetalhesProduto implements OnInit {
  termoBusca = '';
  produto: ProdutoDetalhe | undefined;

  // Variáveis de controle de seleção
  tamanhoSelecionado: string = '';
  corSelecionada: string = '';

  constructor(
    private route: ActivatedRoute,
    private location: Location
  ) {}

  ngOnInit() {
    // Pega o ID da URL
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.carregarProdutoMock(id);
  }

  voltar() {
    this.location.back();
  }

  selecionarTamanho(tamanho: string) {
    this.tamanhoSelecionado = tamanho;
  }

  selecionarCor(cor: string) {
    this.corSelecionada = cor;
  }

  // --- MOCK DE DADOS (Simulação) ---
  carregarProdutoMock(id: number) {
    this.produto = {
      id: id,
      nome: 'Vestido Floral Curto',
      descricao: 'Vestido confeccionado em viscose leve, com modelagem solta e caimento fluido. Ideal para dias quentes.',
      codigo: 'REF-9823',
      cores: ['#FFFFFF', '#000000', '#87A97A', '#E6B8B7'], // Branco, Preto, Verde, Rosa
      tamanhos: ['36', '38', '40', '42', '44', '46', '48', '50', '52'],
      imagemUrl: 'https://images.pexels.com/photos/7671160/pexels-photo-7671160.jpeg?auto=compress&cs=tinysrgb&w=1200',
      guiaTamanhoTexto: 'Modelo veste tamanho 38. Altura: 1.70m, Busto: 85cm, Cintura: 65cm.'
    };
  }
}

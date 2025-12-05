import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';

interface ItemCarrinho {
  id: number;
  descricao: string;
  codigo: string;
  cor: string;
  tamanho: string;
  preco: number;
  quantidade: number;
  imagemUrl: string;
}

@Component({
  selector: 'app-carrinho',
  standalone: true, // Adicionado standalone true se for Angular 17+
  imports: [
    CommonModule,
    FormsModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatInputModule,
  ],
  templateUrl: './carrinho.html',
  styleUrl: './carrinho.scss',
})
export class Carrinho {

  // Mock de dados baseados no wireframe
  itens: ItemCarrinho[] = [
    {
      id: 1,
      descricao: 'Vestido Floral Curto',
      codigo: 'REF-9823',
      cor: '#FFFFFF', // Branco
      tamanho: '38',
      preco: 189.90,
      quantidade: 1,
      imagemUrl: 'https://images.pexels.com/photos/7671160/pexels-photo-7671160.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      descricao: 'Blusa Básica Off-White',
      codigo: 'REF-1234',
      cor: '#000000', // Preto
      tamanho: 'M',
      preco: 79.90,
      quantidade: 2,
      imagemUrl: 'https://images.pexels.com/photos/7691088/pexels-photo-7691088.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      descricao: 'Blusa Básica Off-White',
      codigo: 'REF-1234',
      cor: '#000000', // Preto
      tamanho: 'M',
      preco: 79.90,
      quantidade: 2,
      imagemUrl: 'https://images.pexels.com/photos/7691088/pexels-photo-7691088.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      descricao: 'Blusa Básica Off-White',
      codigo: 'REF-1234',
      cor: '#000000', // Preto
      tamanho: 'M',
      preco: 79.90,
      quantidade: 2,
      imagemUrl: 'https://images.pexels.com/photos/7691088/pexels-photo-7691088.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      descricao: 'Blusa Básica Off-White',
      codigo: 'REF-1234',
      cor: '#000000', // Preto
      tamanho: 'M',
      preco: 79.90,
      quantidade: 2,
      imagemUrl: 'https://images.pexels.com/photos/7691088/pexels-photo-7691088.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    
  ];

  frete: number = 25.00;

  // Lógica para alterar quantidade
  alterarQuantidade(item: ItemCarrinho, delta: number) {
    const novaQtd = item.quantidade + delta;
    if (novaQtd >= 1) {
      item.quantidade = novaQtd;
    }
  }

  removerItem(index: number) {
    this.itens.splice(index, 1);
  }

  // Cálculos dinâmicos
  get subtotal(): number {
    return this.itens.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);
  }

  get total(): number {
    return this.subtotal + this.frete;
  }
}

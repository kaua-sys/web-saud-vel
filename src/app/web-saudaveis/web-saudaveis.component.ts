import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { Saudavel } from './Produtos'; 

@Component({
  selector: 'app-web-saudaveis',
  standalone: true,
  imports: [FormsModule, NgClass],
  templateUrl: './web-saudaveis.component.html',
  styleUrl: './web-saudaveis.component.css'
})
export class WebSaudaveisComponent {
  id_produto: number = 0;
  produto1: string = '';
  valor1: number = 0.0;
  listaProdutos: Saudavel[] = [];

  addProduto(): void {
    const novoItem = new Saudavel(
      this.listaProdutos.length + 1,
      this.produto1,
      this.valor1
    );

    
    this.listaProdutos.push(novoItem);

    
    this.produto1 = '';
    this.valor1 = 0.0;
  }

  Limpar(): void {
    this.listaProdutos = [];
  }
} 
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { Saudavel } from './Produtos'; 
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-web-saudaveis',
  standalone: true,
  imports: [FormsModule, NgClass],
  templateUrl: './web-saudaveis.component.html',
  styleUrl: './web-saudaveis.component.css'
})

export class WebSaudaveisComponent {
  // Variáveis dos campos e lista
  id_produto: number = 0;
  produto1: string = '';
  valor1: number = 0.0;
  listaProdutos: Saudavel[] = [];

  // Variáveis para controle da edição
  idProdutoEdit = 0;
  edit = false;
  
  // Adiciona um novo produto na lista
  addProduto(): void {
    const novoItem = new Saudavel(
      this.listaProdutos.length + 1,
      this.produto1,
      this.valor1
    );

    this.listaProdutos.push(novoItem);

    // Limpa os campos após adicionar
    this.produto1 = '';
    this.valor1 = 0.0;
  }

  // Limpa toda a lista de produtos
  Limpar(): void {
    this.listaProdutos = [];
  }

  // Preenche os campos do formulário com os dados do item
  carregarCampos(produto: Saudavel) {
    this.produto1 = produto.produto;
    this.valor1 = produto.valor;
  }
  
  // Ativa o modo de edição e carrega o item selecionado
  prepararEdicao(produto: Saudavel) {
    this.edit = true;
    this.idProdutoEdit = produto.id_produto;
    this.carregarCampos(produto);
  }

  // Salva as alterações no produto que está sendo editado
  editar() {
    const itemEncontrado = this.listaProdutos.find(item => item.id_produto === this.idProdutoEdit);

    if (itemEncontrado) {
      itemEncontrado.produto = this.produto1;
      itemEncontrado.valor = this.valor1;
    }

    // Finaliza o modo de edição e limpa os campos
    this.edit = false;
    this.produto1 = '';
    this.valor1 = 0.0;
  }

  // Remove o produto selecionado da lista pelo ID
  excluirProduto(id_produto: number){
    this.listaProdutos = this.listaProdutos.filter(item => item.id_produto !== id_produto);
  }
}
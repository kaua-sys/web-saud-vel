// Classe que representa a estrutura/modelo de um produto saudável
export class Saudavel {
  // Propriedades do produto
  id_produto: number;
  produto: string;
  valor: number;
  statusSelecionado: boolean;

  // Construtor para inicializar os valores do produto
  constructor(idProduto: number, produto: string, valor: number, statusSelecionado: boolean = false) {
    this.id_produto = idProduto;
    this.produto = produto;
    this.valor = valor;
    this.statusSelecionado = statusSelecionado;
  }
}
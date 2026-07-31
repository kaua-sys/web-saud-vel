export class Saudavel {
    id_produto: number;
    produto: string;
    valor: number;
    statusSelecionado: boolean;
  
    constructor(idProduto: number, produto: string, valor: number, statusSelecionado: boolean = false) {
      this.id_produto = idProduto;
      this.produto = produto;
      this.valor = valor;
      this.statusSelecionado = statusSelecionado;
    }
  }
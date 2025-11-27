// ================================================
// REFATORAÇÃO DO SISTEMA DE BIBLIOTECA
// ================================================

// Classe Livro representa um livro com suas propriedades básicas
class Livro {
  private _id: number;
  private _titulo: string;
  private _autor: string;
  private _ano: number;
  private _categoria: string;
  private _quantidade: number;
  private _disponiveis: number;
  private _preco: number;

  constructor(id: number, titulo: string, autor: string, ano: number, categoria: string, quantidade: number, preco: number) {
    this._id = id;
    this._titulo = titulo;
    this._autor = autor;
    this._ano = ano;
    this._categoria = categoria;
    this._quantidade = quantidade;
    this._disponiveis = quantidade;
    this._preco = preco;
  }

  // Encapsulamento: uso de getters para controlar acesso
  public get id() { return this._id; }
  public get titulo() { return this._titulo; }
  public get autor() { return this._autor; }
  public get disponiveis() { return this._disponiveis; }
  public get categoria() { return this._categoria; }

  // Método para emprestar um livro
  public emprestar(): boolean {
    if (this._disponiveis > 0) {
      this._disponiveis--;
      return true;
    }
    return false;
  }

  // Método para devolver um livro
  public devolver(): void {
    if (this._disponiveis < this._quantidade) {
      this._disponiveis++;
    }
  }

  public exibirInfo(): void {
    console.log(`📚 ${this._titulo} - ${this._autor} | Disponíveis: ${this._disponiveis}/${this._quantidade}`);
  }
}

// ================================================
// CLASSE USUARIO
// ================================================

abstract class Usuario {
  protected _id: number;
  protected _nome: string;
  protected _cpf: string;
  protected _ativo: boolean;
  protected _multas: number;
  protected _telefone: string;

  constructor(id: number, nome: string, cpf: string, telefone: string) {
    this._id = id;
    this._nome = nome;
    this._cpf = cpf;
    this._telefone = telefone;
    this._ativo = true;
    this._multas = 0;
  }

  public get id() { return this._id; }
  public get nome() { return this._nome; }
  public get ativo() { return this._ativo; }
  public get multas() { return this._multas; }

  public adicionarMulta(valor: number): void {
    this._multas += valor;
  }

  public abstract getLimiteEmprestimos(): number;
  public abstract getDiasPermitidos(tipo: string): number;
  public abstract getTaxaMulta(): number;
}

// Classes específicas de tipos de usuários
class Estudante extends Usuario {
  public getLimiteEmprestimos(): number { return 3; }
  public getDiasPermitidos(tipo: string): number {
    return tipo === "renovacao" ? 7 : 14;
  }
  public getTaxaMulta(): number { return 0.5; }
}

class Professor extends Usuario {
  public getLimiteEmprestimos(): number { return 5; }
  public getDiasPermitidos(tipo: string): number {
    return tipo === "renovacao" ? 15 : 30;
  }
  public getTaxaMulta(): number { return 0.3; }
}

class Comum extends Usuario {
  public getLimiteEmprestimos(): number { return 2; }
  public getDiasPermitidos(tipo: string): number {
    return tipo === "renovacao" ? 3 : 7;
  }
  public getTaxaMulta(): number { return 1.0; }
}

// ================================================
// CLASSE EMPRESTIMO
// ================================================

class Emprestimo {
  public readonly id: number;
  public readonly usuario: Usuario;
  public readonly livro: Livro;
  public readonly dataEmprestimo: Date;
  public readonly dataDevolucao: Date;
  public devolvido: boolean = false;
  public multa: number = 0;

  constructor(id: number, usuario: Usuario, livro: Livro, dias: number) {
    this.id = id;
    this.usuario = usuario;
    this.livro = livro;
    this.dataEmprestimo = new Date();
    this.dataDevolucao = new Date();
    this.dataDevolucao.setDate(this.dataDevolucao.getDate() + dias);
  }

  // Método que calcula multa caso devolvido após a data limite
  public calcularMulta(): number {
    const hoje = new Date();
    if (hoje > this.dataDevolucao) {
      const diasAtraso = Math.floor((hoje.getTime() - this.dataDevolucao.getTime()) / (1000 * 60 * 60 * 24));
      this.multa = diasAtraso * this.usuario.getTaxaMulta();
      return this.multa;
    }
    return 0;
  }
}

// ================================================
// CLASSE PRINCIPAL: BIBLIOTECA
// ================================================

class Biblioteca {
  private livros: Livro[] = [];
  private usuarios: Usuario[] = [];
  private emprestimos: Emprestimo[] = [];

  // Método para adicionar livros
  public adicionarLivro(livro: Livro): void {
    this.livros.push(livro);
  }

  // Método para cadastrar usuários
  public cadastrarUsuario(usuario: Usuario): void {
    this.usuarios.push(usuario);
  }

  // Método para emprestar livro
  public emprestarLivro(usuarioId: number, livroId: number, dias: number, tipo: string): void {
    const usuario = this.usuarios.find(u => u.id === usuarioId);
    const livro = this.livros.find(l => l.id === livroId);

    if (!usuario || !livro) {
      console.log("❌ Usuário ou livro não encontrado.");
      return;
    }

    if (!usuario.ativo) {
      console.log("❌ Usuário inativo.");
      return;
    }

    if (usuario.multas > 0) {
      console.log(`❌ Usuário possui multa de R$${usuario.multas.toFixed(2)}.`);
      return;
    }

    const emprestimosUsuario = this.emprestimos.filter(e => e.usuario.id === usuarioId && !e.devolvido);
    if (emprestimosUsuario.length >= usuario.getLimiteEmprestimos()) {
      console.log("❌ Limite de empréstimos atingido.");
      return;
    }

    if (!livro.emprestar()) {
      console.log("❌ Livro indisponível no momento.");
      return;
    }

    const diasPermitidos = usuario.getDiasPermitidos(tipo);
    if (dias > diasPermitidos) {
      console.log(`❌ Dias solicitados (${dias}) excedem o permitido (${diasPermitidos}).`);
      livro.devolver();
      return;
    }

    const emprestimo = new Emprestimo(this.emprestimos.length + 1, usuario, livro, dias);
    this.emprestimos.push(emprestimo);
    console.log(`✅ Empréstimo realizado com sucesso para ${usuario.nome}!`);
  }

  // Método para devolução
  public devolverLivro(emprestimoId: number): void {
    const emprestimo = this.emprestimos.find(e => e.id === emprestimoId);
    if (!emprestimo || emprestimo.devolvido) {
      console.log("❌ Empréstimo inválido ou já devolvido.");
      return;
    }

    const multa = emprestimo.calcularMulta();
    emprestimo.usuario.adicionarMulta(multa);
    emprestimo.livro.devolver();
    emprestimo.devolvido = true;

    console.log(`📦 Livro devolvido com sucesso! Multa: R$${multa.toFixed(2)}`);
  }

  // Relatório simplificado
  public gerarRelatorio(): void {
    console.log("\n📊 RELATÓRIO DA BIBLIOTECA");
    console.log(`Livros: ${this.livros.length}`);
    console.log(`Usuários: ${this.usuarios.length}`);
    console.log(`Empréstimos ativos: ${this.emprestimos.filter(e => !e.devolvido).length}`);
  }
}

// ================================================
// SIMULAÇÃO
// ================================================
const biblioteca = new Biblioteca();

biblioteca.adicionarLivro(new Livro(1, "Clean Code", "Robert Martin", 2008, "Tecnologia", 3, 89.90));
biblioteca.adicionarLivro(new Livro(2, "1984", "George Orwell", 1949, "Ficção", 2, 45.00));

biblioteca.cadastrarUsuario(new Estudante(1, "Ana Silva", "12345678901", "48999999999"));
biblioteca.cadastrarUsuario(new Professor(2, "Carlos Santos", "98765432100", "48988888888"));

biblioteca.emprestarLivro(1, 1, 10, "normal");
biblioteca.emprestarLivro(2, 2, 20, "normal");

biblioteca.devolverLivro(1);
biblioteca.gerarRelatorio();

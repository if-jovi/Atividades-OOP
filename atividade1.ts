// ============================================================
// ATIVIDADE 1 — SISTEMA DE BIBLIOTECA (com explicações detalhadas)
// Conceitos: Classe, Objeto, Métodos e Atributos
// ============================================================

// ======================================================================
// 🏛️ CLASSE LIVRO BIBLIOTECA
// Essa classe representa um livro do acervo de uma biblioteca.
// Ela tem atributos (dados do livro) e MÉTODOS (ações possíveis com o livro) conforme a seguir.
// ======================================================================

class LivroBiblioteca {
  // ---------------------------
  // 🔹 ATRIBUTOS (características do livro)
  // ---------------------------
  // Todos são privados para garantir o encapsulamento que protege os dados,
  // ou seja, não podem ser modificados diretamente fora da classe, deve-se utilizar pelos métodos set para 
  // conseguir manipular fora da classe.
  private titulo: string;
  private autor: string;
  private editora: string;
  private anoPublicacao: number;
  private disponivel: boolean; // indica se o livro está disponível ou não para empréstimo(vai ser utilizado para a 
  // lógica de empréstimo)

  // ---------------------------
  // 🏗️ CONSTRUTOR
  // ---------------------------
  // O construtor é um método interno que é executado sempre que criamos um novo livro.
  constructor(titulo: string, autor: string, editora: string, anoPublicacao: number) {
    // Aqui associamos os parâmetros recebidos aos atributos da classe
    this.titulo = titulo;
    this.autor = autor;
    this.editora = editora;
    this.anoPublicacao = anoPublicacao;
    this.disponivel = true; // todo livro novo começa como "disponível"
  }

  // ---------------------------
  // 📘 MÉTODO emprestar()
  // ---------------------------
  // Esse método vai tenta emprestar o livro.
  // Caso o livro esteja disponível, ele muda o estado para "emprestado" e retorna true.
  // Caso contrário, mostra uma mensagem de erro e retorna false.
  public emprestar(): boolean {
    if (this.disponivel) {
      // se estiver disponível
      this.disponivel = false; // marca o livro como emprestado
      console.log(`O livro "${this.titulo}" foi emprestado com sucesso!`);
      return true;
    } else {
      // se já estiver emprestado
      console.log(`O livro "${this.titulo}" já está emprestado e não pode ser emprestado novamente.`);
      return false;
    }
  }

  // ---------------------------
  // 📙 MÉTODO devolver()
  // ---------------------------
  // Esse método devolve o livro para a biblioteca.
  // Se o livro estava emprestado, ele volta a ficar disponível.
  public devolver(): void {
    if (!this.disponivel) {
      // se o livro estava emprestado
      this.disponivel = true;
      console.log(`livro "${this.titulo}" foi devolvido e está disponível novamente.`);
    } else {
      // se o livro já estava disponível
      console.log(`O livro "${this.titulo}" já estava disponível, não há necessidade de devolução.`);
    }
  }

  // ---------------------------
  //  MÉTODOS GETTER
  // ---------------------------
  // Métodos que permitem acessar informações específicas do livro
  // sem alterar os valores diretamente (encapsulamento).
  public getTitulo(): string {
    return this.titulo;
  }

  public estaDisponivel(): boolean {
    return this.disponivel;
  }
}

// ======================================================================
// CLASSE USUARIO BIBLIOTECA
// Representa uma pessoa que pode pegar livros emprestados na biblioteca.
// Também demonstra como uma classe pode "interagir" com outra (relação entre objetos).
// ======================================================================

class UsuarioBiblioteca {
  // ---------------------------
  // ATRIBUTOS
  // ---------------------------
  private nome: string;
  private identificacao: string;
  private livrosEmprestados: LivroBiblioteca[]; // lista com os livros emprestados pelo usuário

  // ---------------------------
  // CONSTRUTOR
  // ---------------------------
  constructor(nome: string, identificacao: string) {
    this.nome = nome;
    this.identificacao = identificacao;
    this.livrosEmprestados = []; // começa com nenhum livro emprestado
  }

  // ---------------------------
  // MÉTODO pegarLivro()
  // ---------------------------
  // Tenta emprestar um livro para o usuário.
  // Se o livro estiver disponível, ele é adicionado à lista de livros emprestados.
  public pegarLivro(livro: LivroBiblioteca): void {
    // Tentamos emprestar o livro chamando o método emprestar() da outra classe
    if (livro.emprestar()) {
      // Se o empréstimo deu certo, adicionamos o livro à lista do usuário
      this.livrosEmprestados.push(livro);
      console.log(`${this.nome} pegou o livro "${livro.getTitulo()}".`);
    } else {
      // Se não deu certo (livro já emprestado), mostramos uma mensagem
      console.log(`${this.nome} não conseguiu pegar o livro "${livro.getTitulo()}".`);
    }
  }

  // ---------------------------
  // MÉTODO devolverLivro()
  // ---------------------------
  // Permite que o usuário devolva um livro que ele pegou emprestado.
  public devolverLivro(livro: LivroBiblioteca): void {
    // Verificamos se o livro está realmente com o usuário
    const index = this.livrosEmprestados.indexOf(livro);

    if (index !== -1) {
      // Se o livro foi encontrado na lista
      this.livrosEmprestados.splice(index, 1); // removemos o livro da lista do usuário
      livro.devolver(); // chamamos o método da outra classe para atualizar o estado
      console.log(`${this.nome} devolveu o livro "${livro.getTitulo()}".`);
    } else {
      // Se o livro não está na lista, o usuário não o possui
      console.log(`${this.nome} não possui o livro "${livro.getTitulo()}".`);
    }
  }
}

// ======================================================================
// SIMULAÇÃO — TESTANDO O SISTEMA
// ======================================================================

// Criando alguns livros do acervo
const livro1 = new LivroBiblioteca("O Pequeno Príncipe", "Antoine de Saint-Exupéry", "HarperCollins", 1943);
const livro2 = new LivroBiblioteca("Dom Casmurro", "Machado de Assis", "Globo", 1899);
const livro3 = new LivroBiblioteca("1984", "George Orwell", "Companhia das Letras", 1949);
const livro4 = new LivroBiblioteca("O Hobbit", "J.R.R. Tolkien", "HarperCollins", 1937);

// Criando usuários da biblioteca
const usuario1 = new UsuarioBiblioteca("João Vitor", "U001");
const usuario2 = new UsuarioBiblioteca("Maria Clara", "U002");
const usuario3 = new UsuarioBiblioteca("Pedro Silva", "U003");

// ======================================================================
// SIMULAÇÃO DAS OPERAÇÕES DE EMPRÉSTIMO E DEVOLUÇÃO
// ======================================================================

// João pega o livro O Pequeno Príncipe
usuario1.pegarLivro(livro1);

// Maria tenta pegar o mesmo livro, mas não pode (já emprestado)
usuario2.pegarLivro(livro1);

// Pedro pega o livro 1984
usuario3.pegarLivro(livro3);

// Maria pega O Hobbit
usuario2.pegarLivro(livro4);

// João devolve O Pequeno Príncipe
usuario1.devolverLivro(livro1);

// Agora Maria tenta pegar O Pequeno Príncipe novamente (e consegue)
usuario2.pegarLivro(livro1);

// Pedro devolve o livro 1984
usuario3.devolverLivro(livro3);

// João pega Dom Casmurro
usuario1.pegarLivro(livro2);

// João devolve Dom Casmurro
usuario1.devolverLivro(livro2);

// Maria devolve O Pequeno Príncipe
usuario2.devolverLivro(livro1);

// ======================================================================
// CONCLUSÃO:
// ======================================================================
// Este programa mostra como usar classes e objetos na prática.
// Cada livro é um OBJETO criado a partir da classe LivroBiblioteca.
// Cada usuário é um OBJETO criado a partir da classe UsuarioBiblioteca.
// Os métodos emprestar() e devolver() controlam o estado de cada livro.
// O encapsulamento protege os atributos internos das classes.
// Assim, o sistema fica organizado, seguro e fácil de entender.
// ============================================================

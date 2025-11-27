// ===========================================
// ATIVIDADE 2 — SISTEMA DE FUNCIONÁRIOS
// Conceitos: Herança e Polimorfismo
// ===========================================

// A classe abstrata "Funcionario" é a base (ou superclasse) de todas as outras.
// Ela serve como um molde que as outras classes (Gerente, Desenvolvedor, Estagiario) vão seguir.
abstract class Funcionario {
  nome: string;
  salario: number;
  identificacao: string;

  constructor(nome: string, salario: number, identificacao: string) {
    this.nome = nome;
    this.salario = salario;
    this.identificacao = identificacao;
  }

  // Método abstrato: não tem implementação aqui.
  // Ele será OBRIGATORIAMENTE sobrescrito (redefinido) pelas classes filhas.
  abstract calcularSalario(): number;

  // Método comum para exibir informações básicas do funcionário
  exibirInfo(): void {
    console.log(`👤 Nome: ${this.nome} | ID: ${this.identificacao}`);
  }
}

// ===========================================
// CLASSE GERENTE
// ===========================================

// A classe Gerente herda de Funcionario usando a palavra-chave "extends".
// Isso significa que ela tem todos os atributos e métodos de Funcionario,
// mas pode adicionar suas próprias características.
class Gerente extends Funcionario {
  // O gerente ganha um bônus fixo de 20% sobre o salário base.
  calcularSalario(): number {
    // A lógica do gerente é simples: salário + 20%
    const salarioFinal = this.salario * 1.2;
    console.log(`💼 [Gerente] ${this.nome} - Salário com bônus de 20%: R$ ${salarioFinal.toFixed(2)}`);
    return salarioFinal;
  }
}

// ===========================================
// CLASSE DESENVOLVEDOR
// ===========================================

// O desenvolvedor também é um funcionário, mas o bônus depende da quantidade de projetos entregues.
// Cada projeto entrega um bônus de 10% sobre o salário base.
class Desenvolvedor extends Funcionario {
  projetosEntregues: number; // quantidade de projetos entregues

  constructor(nome: string, salario: number, identificacao: string, projetosEntregues: number) {
    // Chamamos o construtor da classe pai (Funcionario) com "super"
    super(nome, salario, identificacao);
    this.projetosEntregues = projetosEntregues;
  }

  calcularSalario(): number {
    // Para cada projeto, soma 10% ao salário base.
    const bonus = this.salario * 0.1 * this.projetosEntregues;
    const salarioFinal = this.salario + bonus;
    console.log(
      `💻 [Desenvolvedor] ${this.nome} - ${this.projetosEntregues} projetos entregues | Salário com bônus: R$ ${salarioFinal.toFixed(2)}`
    );
    return salarioFinal;
  }
}

// ===========================================
// CLASSE ESTAGIÁRIO
// ===========================================

// O estagiário é o funcionário mais simples.
// Ele tem um salário fixo e não recebe bônus.
class Estagiario extends Funcionario {
  calcularSalario(): number {
    // O estagiário não tem bônus, então o salário final é igual ao salário base.
    console.log(`📘 [Estagiário] ${this.nome} - Salário fixo: R$ ${this.salario.toFixed(2)}`);
    return this.salario;
  }
}

// ===========================================
// SIMULAÇÃO
// ===========================================

// Aqui, vamos criar vários objetos de diferentes tipos de funcionários.
// Mesmo sendo de classes diferentes, todos podem ser tratados como "Funcionario"
// por causa do polimorfismo (todos herdam da classe base Funcionario).

// Lista de funcionários (todos do tipo Funcionario)
const funcionarios: Funcionario[] = [];

// Criando 4 gerentes
funcionarios.push(new Gerente("Ana", 8000, "G001"));
funcionarios.push(new Gerente("Bruno", 9500, "G002"));
funcionarios.push(new Gerente("Clara", 8700, "G003"));
funcionarios.push(new Gerente("Daniel", 10000, "G004"));

// Criando 4 desenvolvedores
funcionarios.push(new Desenvolvedor("Eduardo", 6000, "D001", 3));
funcionarios.push(new Desenvolvedor("Fernanda", 5500, "D002", 1));
funcionarios.push(new Desenvolvedor("Gustavo", 7000, "D003", 5));
funcionarios.push(new Desenvolvedor("Helena", 6200, "D004", 2));

// Criando 4 estagiários
funcionarios.push(new Estagiario("Igor", 1800, "E001"));
funcionarios.push(new Estagiario("Juliana", 2000, "E002"));
funcionarios.push(new Estagiario("Karina", 1900, "E003"));
funcionarios.push(new Estagiario("Lucas", 2100, "E004"));

// ===========================================
// DEMONSTRAÇÃO DO POLIMORFISMO
// ===========================================

console.log("===== CÁLCULO DE SALÁRIOS =====\n");

// Aqui ocorre o polimorfismo:
// embora todos sejam do tipo "Funcionario",
// o método calcularSalario() que será executado
// é o da classe específica de cada objeto (Gerente, Desenvolvedor ou Estagiário).

for (const funcionario of funcionarios) {
  funcionario.exibirInfo(); // Mostra nome e ID do funcionário
  funcionario.calcularSalario(); // Chama o método específico de cada classe
  console.log("----------------------------------------\n");
}

// ===========================================
// EXPLICAÇÃO (resumo em comentários)
// ===========================================

// 🔹 A herança permite que as classes filhas (Gerente, Desenvolvedor, Estagiario)
//    usem atributos e métodos da classe base (Funcionario).
//
// 🔹 O polimorfismo permite que diferentes classes (filhas)
//    tenham comportamentos diferentes para o mesmo método (calcularSalario()).
//
// 🔹 No laço for, quando chamamos funcionario.calcularSalario(),
//    o TypeScript "descobre" automaticamente qual versão do método usar.
//    Se for Gerente → usa a versão do Gerente.
//    Se for Desenvolvedor → usa a versão do Desenvolvedor.
//    Se for Estagiario → usa a versão do Estagiario.
//
// 🔹 Isso é o polimorfismo em ação: o mesmo método,
//    mas com comportamentos diferentes dependendo do tipo do objeto.

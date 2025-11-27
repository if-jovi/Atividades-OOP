// =============================================
// ATIVIDADE 3 - SISTEMA DE PAGAMENTO
// Conceitos: Abstração, Encapsulamento e Relacionamento
// =============================================

// =============================================
// CLASSE CONTA BANCÁRIA
// =============================================

// A classe ContaBancaria representa uma conta real de uma pessoa.
// Aqui aplicamos ENCAPSULAMENTO, ou seja, protegemos os dados da conta.
// O saldo e o histórico são privados e só podem ser acessados através de métodos controlados (getters/setters).
class ContaBancaria {
  private titular: string;
  private numeroConta: string;
  private saldo: number;
  private historico: string[];

  constructor(titular: string, numeroConta: string, saldoInicial: number) {
    this.titular = titular;
    this.numeroConta = numeroConta;
    this.saldo = saldoInicial;
    this.historico = [`Conta criada com saldo inicial: R$ ${saldoInicial.toFixed(2)}`];
  }

  // Método para consultar o saldo (getter)
  public getSaldo(): number {
    return this.saldo;
  }

  // Método para adicionar saldo (depósito)
  public depositar(valor: number): void {
    this.saldo += valor;
    this.historico.push(`Depósito de R$ ${valor.toFixed(2)} | Saldo atual: R$ ${this.saldo.toFixed(2)}`);
  }

  // Método para subtrair saldo (pagamento, saque, etc)
  public sacar(valor: number): boolean {
    if (this.saldo >= valor) {
      this.saldo -= valor;
      this.historico.push(`Saque/Pagamento de R$ ${valor.toFixed(2)} | Saldo atual: R$ ${this.saldo.toFixed(2)}`);
      return true;
    } else {
      this.historico.push(`Tentativa de pagamento de R$ ${valor.toFixed(2)} falhou (saldo insuficiente)`);
      return false;
    }
  }

  // Método para adicionar informações ao histórico (ex: pagamento bem-sucedido)
  public registrarMovimentacao(descricao: string): void {
    this.historico.push(descricao);
  }

  // Método para mostrar o histórico completo
  public exibirHistorico(): void {
    console.log(`📜 Histórico da conta ${this.numeroConta} - Titular: ${this.titular}`);
    this.historico.forEach((linha) => console.log("  • " + linha));
    console.log("---------------------------------------------------\n");
  }
}

// =============================================
// INTERFACE MEIO DE PAGAMENTO
// =============================================

// A interface define o "contrato" que todos os meios de pagamento devem seguir.
// Isso é ABSTRAÇÃO: estamos definindo uma ideia geral, e cada classe vai implementar à sua maneira.
interface MeioPagamento {
  processarPagamento(valor: number, conta: ContaBancaria): void;
}

// =============================================
// CLASSES CONCRETAS DE PAGAMENTO
// =============================================

// Cada classe implementa a interface "MeioPagamento"
// e tem sua própria lógica de validação e comportamento.

// ---------------------------
// CARTÃO DE CRÉDITO
// ---------------------------
// O cartão de crédito não desconta do saldo diretamente,
// mas precisa validar o limite antes de processar.
class CartaoCredito implements MeioPagamento {
  private numeroCartao: string;
  private limite: number;
  private titular: string;

  constructor(titular: string, numeroCartao: string, limite: number) {
    this.titular = titular;
    this.numeroCartao = numeroCartao;
    this.limite = limite;
  }

  processarPagamento(valor: number, conta: ContaBancaria): void {
    console.log(`💳 [Crédito] Tentando pagar R$ ${valor.toFixed(2)} com cartão de crédito de ${this.titular}...`);
    if (valor <= this.limite) {
      this.limite -= valor; // reduz o limite disponível
      conta.registrarMovimentacao(`Pagamento de R$ ${valor.toFixed(2)} via Cartão de Crédito (${this.numeroCartao})`);
      console.log(`✅ Pagamento aprovado no crédito! Limite restante: R$ ${this.limite.toFixed(2)}\n`);
    } else {
      console.log(`❌ Pagamento negado! Limite insuficiente no cartão de crédito.\n`);
    }
  }
}

// ---------------------------
// CARTÃO DE DÉBITO
// ---------------------------
// O cartão de débito desconta o valor direto do saldo da conta.
// Aqui o método processarPagamento interage com o método sacar() da ContaBancaria.
class CartaoDebito implements MeioPagamento {
  private numeroCartao: string;
  private titular: string;

  constructor(titular: string, numeroCartao: string) {
    this.titular = titular;
    this.numeroCartao = numeroCartao;
  }

  processarPagamento(valor: number, conta: ContaBancaria): void {
    console.log(`🏧 [Débito] Tentando pagar R$ ${valor.toFixed(2)} com cartão de débito de ${this.titular}...`);
    if (conta.sacar(valor)) {
      conta.registrarMovimentacao(`Pagamento de R$ ${valor.toFixed(2)} via Cartão de Débito (${this.numeroCartao})`);
      console.log(`✅ Pagamento aprovado no débito!\n`);
    } else {
      console.log(`❌ Pagamento negado! Saldo insuficiente na conta.\n`);
    }
  }
}

// ---------------------------
// BOLETO BANCÁRIO
// ---------------------------
// O boleto demora mais tempo para processar.
// Aqui simulamos essa "validação extra".
class BoletoBancario implements MeioPagamento {
  private codigoBarras: string;

  constructor(codigoBarras: string) {
    this.codigoBarras = codigoBarras;
  }

  processarPagamento(valor: number, conta: ContaBancaria): void {
    console.log(`📄 [Boleto] Processando pagamento de R$ ${valor.toFixed(2)} com código ${this.codigoBarras}...`);
    if (conta.sacar(valor)) {
      conta.registrarMovimentacao(`Pagamento de R$ ${valor.toFixed(2)} via Boleto (${this.codigoBarras})`);
      console.log(` Boleto pago com sucesso!\n`);
    } else {
      console.log(` Boleto não pago! Saldo insuficiente na conta.\n`);
    }
  }
}

// ---------------------------
// PIX
// ---------------------------
// O Pix é instantâneo e simples, mas exige chave válida.
class Pix implements MeioPagamento {
  private chavePix: string;

  constructor(chavePix: string) {
    this.chavePix = chavePix;
  }

  processarPagamento(valor: number, conta: ContaBancaria): void {
    console.log(`⚡ [Pix] Enviando R$ ${valor.toFixed(2)} para a chave PIX: ${this.chavePix}`);
    if (conta.sacar(valor)) {
      conta.registrarMovimentacao(`Pagamento de R$ ${valor.toFixed(2)} via Pix (${this.chavePix})`);
      console.log(` Pix enviado com sucesso!\n`);
    } else {
      console.log(` Falha no Pix! Saldo insuficiente.\n`);
    }
  }
}

// =============================================
// SIMULAÇÃO PRÁTICA
// =============================================

// Criando 4 contas bancárias
const conta1 = new ContaBancaria("João", "001", 3000);
const conta2 = new ContaBancaria("Maria", "002", 1500);
const conta3 = new ContaBancaria("Carlos", "003", 5000);
const conta4 = new ContaBancaria("Ana", "004", 800);

// Criando os meios de pagamento
const cartaoCreditoJoao = new CartaoCredito("João", "1234-5678-9999-0001", 2000);
const cartaoDebitoMaria = new CartaoDebito("Maria", "9876-5432-1111-2222");
const boletoCarlos = new BoletoBancario("34191.09008 76543.210004 56789.123456 7 89000000012345");
const pixAna = new Pix("ana@banco.com");

// =============================================
// TESTANDO OS PAGAMENTOS (demonstração)
// =============================================

console.log("===== INÍCIO DAS OPERAÇÕES DE PAGAMENTO =====\n");

// João paga no crédito (limite suficiente)
cartaoCreditoJoao.processarPagamento(1200, conta1);

// João tenta pagar mais do que o limite
cartaoCreditoJoao.processarPagamento(1500, conta1);

// Maria paga uma compra no débito
cartaoDebitoMaria.processarPagamento(800, conta2);

// Maria tenta pagar mais do que tem em conta
cartaoDebitoMaria.processarPagamento(1000, conta2);

// Carlos paga um boleto
boletoCarlos.processarPagamento(2500, conta3);

// Ana envia um Pix com saldo insuficiente
pixAna.processarPagamento(1000, conta4);

// Ana deposita dinheiro e faz outro Pix
conta4.depositar(500);
pixAna.processarPagamento(1000, conta4);

// =============================================
// EXIBINDO HISTÓRICO FINAL
// =============================================

console.log("===== HISTÓRICOS FINAIS DAS CONTAS =====\n");
conta1.exibirHistorico();
conta2.exibirHistorico();
conta3.exibirHistorico();
conta4.exibirHistorico();

// =============================================
// EXPLICAÇÃO FINAL (resumo nos comentários)
// =============================================

/*
 CONCEITOS DEMONSTRADOS:

🔹 ENCAPSULAMENTO:
   - Os atributos da ContaBancaria são privados (private), protegendo os dados.
   - Só é possível alterar o saldo por métodos controlados (depositar, sacar).
   - Isso impede que alguém altere o saldo diretamente.

🔹 ABSTRAÇÃO:
   - A interface MeioPagamento define um modelo geral (método processarPagamento),
     mas não diz COMO será feito — cada classe concreta implementa do seu jeito.
   - Assim, simplificamos o conceito de "meio de pagamento", escondendo os detalhes internos.

🔹 RELACIONAMENTO:
   - As classes de pagamento interagem com a classe ContaBancaria (passando a conta como parâmetro).
   - Exemplo: o CartaoDebito chama o método sacar() da ContaBancaria.

🔹 POLIMORFISMO via Interface:
   - Todas as classes (CartaoCredito, CartaoDebito, Boleto, Pix)
     implementam o mesmo método processarPagamento, mas com comportamentos diferentes.

🔹 RESULTADO:
   - O sistema é flexível, seguro e permite adicionar novos meios de pagamento facilmente no futuro.
*/

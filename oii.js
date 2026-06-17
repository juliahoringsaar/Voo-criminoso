// SISTEMA DE RADAR OOP - ESCRITO PELO DEV JÚNIOR
// Problemas graves: JSON cru não é Instância, e quebra de Encapsulamento.

class Voo {
    #status;

    constructor(codigo, destino) {
        this.codigo = codigo;
        this.destino = destino;
        this.#status = "Aguardando Leitura do Radar";
    }

    get status() { return this.#status; }

    // MÉTODO OOP: A classe deveria ser a única responsável por mudar o próprio status!
    avaliarCondicoesClimaticas(velocidadeDoVento) {
        if (velocidadeDoVento > 80) {
            this.#status = "CANCELADO - Risco de Ciclone";
        } else {
            this.#status = "Liberado para Decolagem";
        }
    }
}

// ---------------------------------------------------------
// SIMULAÇÃO DO SISTEMA PRINCIPAL (Onde o Junior errou feio)
// ---------------------------------------------------------

// Simulação de dados chegando da Internet (JSON)
const dadosDaApi = [
    { id_voo: "G3-111", cidade: "Curitiba", vento_kmh: 90 },
    { id_voo: "LA-222", cidade: "São Paulo", vento_kmh: 40 }
];

console.log("Processando dados do Radar...");

// ERRO OOP 1: Ele não usou o 'new Voo()'. Ele pegou o dado cru da internet.
let listaDeVoos = dadosDaApi; 

for (let i = 0; i < listaDeVoos.length; i++) {
    let vooAtual = listaDeVoos[i];
    
    // ERRO OOP 2: Ele está tomando a decisão de cancelar o voo AQUI FORA da classe!
    // Ele ignorou o método 'avaliarCondicoesClimaticas' que estava pronto na classe.
    if (vooAtual.vento_kmh > 80) {
        vooAtual.status = "CANCELADO"; // Forçando criação de variável fora da regra!
    } else {
        vooAtual.status = "OK";
    }

    console.log(`Voo ${vooAtual.id_voo} para ${vooAtual.cidade} | Status: ${vooAtual.status}`);
    
    // TENTATIVA DE USAR MÉTODO (Isso VAI dar erro se você descomentar, sabe por quê?)
    // vooAtual.avaliarCondicoesClimaticas(vooAtual.vento_kmh); 
}

/* 
=========================================================
RELATÓRIO DE AUDITORIA OOP (Mapeamento e Delegação)
Auditores: Julia e João

1. Por que um dado JSON (ex: {id: "123"}) que vem da internet não possui os métodos da nossa classe Voo? Como o comando 'new' resolve isso?
R:  Porque o JSON é apenas um objeto que vem da internet, sem forma. O new Voo() cria uma instância da classe Voo, que tem seus próprios métodos e propriedades, dando forma e comportamento ao objeto.

2. O que aconteceria com a manutenção do sistema se tivéssemos 15 arquivos diferentes avaliando a velocidade do vento manualmente com "IFs", e amanhã a regra mudasse para "ventos > 100"? Por que colocar essa regra dentro do método da Classe Voo salva a nossa vida?
R: Se tivéssemos 15 arquivos diferentes avaliando a velocidade do vento manualmente, teríamos que ir em cada um desses arquivos para mudar a regra, o que é propenso a erros e muito trabalhoso. Colocar essa regra dentro do método da Classe Voo centraliza a lógica de avaliação, tornando a manutenção mais fácil e segura, pois só precisaríamos alterar a regra em um único lugar.          
=========================================================
*/
// =====================================================
// CONFIGURAÇÃO DA ENTREVISTA - edite aqui sem mexer no resto
// =====================================================
const CONFIG = {
  titulo: "Entrevista de Perfil Profissional",
  empresa: "Fabiano Lenchoff",
    corPrincipal: "#1f7a5a",
  logo: "https://endereco-da-sua-imagem.png",
  boasVindas: "Texto de abertura que você quiser mostrar ao candidato.",
  // Cole aqui a URL do Apps Script (veja o arquivo apps-script.gs). Se ficar vazio, o candidato não envia nada
  // e você pode usar o botão de download como alternativa.
  urlEnvio: "https://script.google.com/macros/s/AKfycbwMAWo0AoYB_2q2ie_ITR8_nOo5bNYHhkzryqpl76iTWxio9H1Z5iqwbAoNCIk1A5BfLw/exec",
  // Escala de resposta (1 a 5)
  escala: ["Discordo totalmente", "Discordo", "Neutro", "Concordo", "Concordo totalmente"]
};

// Competências avaliadas (cada uma com 3 afirmações; "inv: true" = pontuação invertida)
const COMPETENCIAS = [
  { id: "organizacao", nome: "Organização e responsabilidade", itens: [
    { t: "Costumo entregar minhas tarefas dentro do prazo combinado." },
    { t: "Faço uma lista ou plano antes de começar um trabalho importante." },
    { t: "Com frequência deixo para a última hora o que preciso fazer.", inv: true }
  ]},
  { id: "equipe", nome: "Trabalho em equipe", itens: [
    { t: "Prefiro dividir o trabalho com colegas a fazer tudo sozinho(a)." },
    { t: "Ajudo colegas mesmo quando a tarefa não é minha." },
    { t: "Quando alguém discorda de mim, tendo a me irritar e me afastar.", inv: true }
  ]},
  { id: "comunicacao", nome: "Comunicação", itens: [
    { t: "Consigo explicar ideias complexas de forma simples." },
    { t: "Escuto com atenção antes de dar minha opinião." },
    { t: "Tenho dificuldade de dizer quando não concordo com algo.", inv: true }
  ]},
  { id: "resiliencia", nome: "Resiliência e controle emocional", itens: [
    { t: "Mantenho a calma em situações de pressão." },
    { t: "Depois de um erro ou crítica, consigo me recuperar rápido e seguir em frente." },
    { t: "Situações inesperadas costumam me desorganizar por muito tempo.", inv: true }
  ]},
  { id: "adaptabilidade", nome: "Adaptabilidade e aprendizado", itens: [
    { t: "Gosto de aprender coisas novas, mesmo fora da minha área." },
    { t: "Aceito bem mudanças de rotina ou de método de trabalho." },
    { t: "Prefiro sempre fazer do jeito que já conheço.", inv: true }
  ]},
  { id: "iniciativa", nome: "Iniciativa e proatividade", itens: [
    { t: "Quando vejo um problema, procuro resolver sem esperar que mandem." },
    { t: "Proponho melhorias no trabalho mesmo sem que me peçam." },
    { t: "Prefiro aguardar instruções a tomar decisões por conta própria.", inv: true }
  ]},
  { id: "etica", nome: "Ética e integridade", itens: [
    { t: "Admito meus erros mesmo quando ninguém perceberia." },
    { t: "Cumpro o que prometo, mesmo quando isso me custa esforço." },
    { t: "Acho aceitável contar uma pequena mentira para evitar um problema no trabalho.", inv: true }
  ]}
];

// Perguntas abertas / situacionais (respostas para você ler)
const ABERTAS = [
  "Conte como foi a sua última venda importante. Como você conduziu o atendimento, do primeiro contato até o fechamento?",
  "Descreva uma situação em que o cliente chegou irritado ou insatisfeito. O que você fez e qual foi o resultado?",
  "Qual é a objeção mais difícil que você já ouviu de um cliente, como \"está caro\" ou \"vou pensar\"? Como você respondeu?",
  "Conte uma venda que você perdeu. O que aconteceu e o que você aprendeu com ela?",
  "Como você se organiza para bater uma meta mensal? O que faz quando percebe, no meio do mês, que está abaixo do esperado?",
  "O cliente pede um desconto que você não pode dar, mas a venda parece garantida se você ceder. O que você faz?",
  "Como você divide o atendimento e as comissões com os colegas? Já viveu uma situação de conflito por clientes ou metas?",
  "O que mais te motiva em vender e o que mais te cansa nessa atividade?"
];

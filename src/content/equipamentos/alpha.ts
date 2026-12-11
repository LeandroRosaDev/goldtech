import type { Equipamento } from "@/types/site"

// Conteúdo do livreto "Alpha - Livreto.pdf" (materiais/equipamentos/alpha).
// Arquivos públicos gerados por scripts/equipamentos/preparar_alpha.py.
const base = "/equipamentos/alpha"

export const alpha: Equipamento = {
  slug: "alpha",
  nome: "Alpha",
  segmento: "Soluções em acessibilidade",
  categoria: "Cadeira elevatória para escadas curvas",
  resumo:
    "Graças ao design estético, a Alpha adapta-se de forma ideal a qualquer ambiente: componentes de alta qualidade, operação intuitiva e conforto em cada trajeto.",
  livreto: `${base}/livreto/alpha-livreto.pdf`,
  imagens: [
    { src: `${base}/imagens/alpha-02.webp`, alt: "Cadeira Alpha com estofado amarelo ao lado de uma escada de madeira" },
    { src: `${base}/imagens/alpha-01.webp`, alt: "Cadeira Alpha com estofado marrom estacionada ao pé da escada, vista de frente" },
    { src: `${base}/imagens/alpha-03.webp`, alt: "Cadeira Alpha com estofado verde-oliva junto à escada, em uma sala" },
    { src: `${base}/imagens/alpha-04.webp`, alt: "Detalhe dos apoios de braço, do joystick e do fecho do cinto da Alpha" },
    { src: `${base}/imagens/alpha-05.webp`, alt: "Cadeira Alpha com estofado bege, vista de frente sobre o trilho" },
    { src: `${base}/imagens/alpha-06.webp`, alt: "Mulher ao lado da cadeira Alpha azul, ao pé de uma escada curva" },
    { src: `${base}/imagens/alpha-07.webp`, alt: "Cadeira Alpha com estofado marrom no patamar, com o trilho curvo ao fundo" },
    { src: `${base}/imagens/alpha-08.webp`, alt: "Cadeira Alpha estacionada com assento e apoio para os pés recolhidos" },
    { src: `${base}/imagens/alpha-09.webp`, alt: "Cadeira Alpha instalada em uma escada em caracol" },
    { src: `${base}/imagens/alpha-10.webp`, alt: "Versão para área externa da Alpha em uma escada de jardim" },
    { src: `${base}/imagens/alpha-11.webp`, alt: "Cadeira Alpha com estofado vermelho e acabamento em madeira" },
    { src: `${base}/imagens/alpha-12.webp`, alt: "Detalhe do assento com base em madeira e estofado em couro veludo" },
    { src: `${base}/imagens/alpha-13.webp`, alt: "Detalhe do apoio de braço em madeira, com chave e fecho do cinto de segurança" },
  ],
  apresentacao: {
    titulo: "Confiável e universal",
    paragrafos: [
      "A cadeira elevatória Alpha reflete o cuidado e a dedicação colocados em cada detalhe. Combinando componentes de alta qualidade, design harmonioso e operação intuitiva, ela se destaca como uma solução confiável para mobilidade.",
      "Cada recurso foi pensado para tornar a subida de escadas simples, confortável e segura, com versatilidade e desempenho consistente diante de qualquer desafio estrutural.",
    ],
  },
  linhas: [
    {
      nome: "Linha Clássica",
      descricao: "A configuração padrão da Alpha, com estofado disponível em diversas cores.",
    },
    {
      nome: "Linha Premium",
      subtitulo: "Especialmente especial",
      itens: [
        { titulo: "Dois tons de madeira", texto: "Assento e encosto disponíveis em marrom escuro ou marrom claro." },
        { titulo: "Couro veludo artificial", texto: "6 opções de tecido em couro veludo para o estofamento do assento e do encosto." },
        {
          titulo: "Apoios de braço",
          texto:
            "Design limpo e sofisticado: apoios largos em plástico de alta resistência, com revestimento em película amadeirada e superfície superior contínua, livre de fixações aparentes.",
        },
      ],
    },
    {
      nome: "Linha Exclusiva",
      subtitulo: "Elegância por excelência",
      itens: [
        {
          titulo: "Madeira de nogueira nobre",
          texto: "Assento, encosto e apoios de braço confeccionados artesanalmente em madeira de nogueira nobre.",
        },
        {
          titulo: "Materiais de primeira linha",
          texto: "Capas exclusivas em tecido ou couro sintético para o estofamento do assento e do encosto.",
        },
        { titulo: "Encosto", texto: "Encosto ergonômico que proporciona conforto ideal." },
      ],
    },
  ],
  motivos: [
    {
      titulo: "Economia de espaço",
      paragrafos: [
        "Pensado para otimizar a circulação sem interferir na rotina da casa. Assim que estacionado, o assento e o apoio para os pés dobram-se para cima, deixando a escada livre e segura para os demais moradores.",
        "Como opção, o apoio para os pés automático elimina a necessidade de se curvar para recolher a estrutura.",
      ],
    },
    {
      titulo: "Ergonomia",
      paragrafos: [
        "O encosto ergonômico se adapta naturalmente à postura do usuário, com apoio adequado e mais estabilidade em cada deslocamento entre os pavimentos.",
        "Entre os opcionais estão o Ergo-Joystick, para um manuseio mais leve e intuitivo, e a base de assento EasyFlex, para ampliar o conforto.",
      ],
    },
    {
      titulo: "Conforto e praticidade",
      paragrafos: [
        "O assento giratório, manual ou automático, posiciona a cadeira de frente para o pavimento na parada, tornando a entrada e a saída mais simples e seguras.",
        "A operação é feita pelo joystick integrado ao apoio de braço ou pelo controle remoto: controle total do trajeto com um toque.",
      ],
    },
    {
      titulo: "Segurança",
      paragrafos: [
        "Desenvolvido sob rígidos padrões europeus de qualidade, combina engenharia de precisão e materiais robustos para suportar o uso diário contínuo com estabilidade e longa vida útil.",
        "Os recursos de segurança atuam em todas as etapas do deslocamento, com proteção constante para você e sua família.",
      ],
    },
  ],
  funcoes: [
    "Condução silenciosa e estável, graças ao sistema de trilhos de dois tubos.",
    "Apoio para os pés dobrável motorizado (opcional), acionado junto com o assento ou por um interruptor no apoio de braço.",
    "Assento giratório automático (opcional), acionado por controle remoto via rádio, para facilitar o embarque e o desembarque.",
    "Operação por joystick; Ergo-Joystick disponível sob solicitação.",
    "Controles remotos via rádio com grande alcance, que abrange vários andares; controle por aplicativo de smartphone como opção.",
    "Cinto de segurança retrátil e sensores de contato, em conformidade com a norma EN 81-40.",
  ],
  especificacoes: [
    { rotulo: "Capacidade", valor: "130 kg (opcional 145 kg)" },
    { rotulo: "Sistema de tração", valor: "Cremalheira e pinhão" },
    { rotulo: "Motor", valor: "24 V CC, a bateria" },
    { rotulo: "Inclinação", valor: "0–52°" },
    { rotulo: "Velocidade", valor: "0,06–0,12 m/s" },
    { rotulo: "Nível de ruído", valor: "Abaixo de 50 dB" },
    { rotulo: "Temperatura de operação", valor: "−15 °C a +45 °C" },
    { rotulo: "Comprimento máximo do trilho", valor: "45 m" },
    { rotulo: "Alimentação elétrica", valor: "1 × 230 V / 50–60 Hz" },
  ],
  trilhos: {
    titulo: "Sistema de trilho duplo",
    texto:
      "Com sistema de trilhos comprovado, diferentes ângulos de curvatura, diversas opções de fixação e acessórios adicionais, a Alpha se adapta até aos layouts mais exigentes.",
    fixacoes: [
      "Pilares parafusados à escada e suportes parafusados na parede",
      "Pilares fixados à escada com grampos",
      "Pilares fixados à viga lateral da escada",
      "Fixação diretamente na parede",
    ],
    configuracoes: [
      {
        titulo: "Partida e parada em linha reta",
        texto: "Como padrão, os trilhos são planejados para que o elevador saia da posição de estacionamento diretamente em linha reta.",
      },
      {
        titulo: "Partida e parada a 90°",
        texto: "Estacionar na lateral é uma opção popular para economizar espaço no corredor e nas escadas.",
      },
      {
        titulo: "Partida e parada a 180°",
        texto: "Se as condições permitirem, a cadeira pode ser estacionada ao lado da escada ou atrás de uma parede.",
      },
      {
        titulo: "Início íngreme",
        texto: "Design de trilho ultracompacto no início, que reduz o espaço necessário no corredor.",
      },
      {
        titulo: "Extensão horizontal",
        texto: "Para minimizar o espaço ocupado na escada, a unidade pode ser estacionada em um trecho horizontal na extremidade.",
      },
      {
        titulo: "Trilho dobrável",
        texto: "O trilho que se dobra automaticamente no início é a solução para portas ou passagens muito estreitas.",
      },
    ],
  },
  versaoExterna: {
    titulo: "Versão para área externa",
    texto: "Adaptada para uso ao ar livre, com construção resistente às intempéries.",
    itens: [
      "Trilhos com revestimento robusto de zinco",
      "Interruptores com grau de proteção IP 67",
      "Assento em vinil à prova d'água e de fácil limpeza",
      "Capa de proteção contra intempéries inclusa",
      "Revestimento transparente resistente aos raios UV nos componentes plásticos",
    ],
    imagem: { src: `${base}/imagens/alpha-10.webp`, alt: "Versão para área externa da Alpha em uma escada de jardim" },
  },
  modelo3d: {
    src: `${base}/modelo/alpha.glb`,
    srcTrilho: `${base}/modelo/alpha-com-trilho.glb`,
    alvo: "0m 0.55m 0.03m",
    orbitaPadrao: "25deg 81deg",
    raio: 1.88,
    raioTrilho: 2.15,
    vistas: [
      { id: "frente", rotulo: "Frente", orbita: "0deg 86deg" },
      { id: "lateral", rotulo: "Lateral", orbita: "90deg 86deg" },
      { id: "traseira", rotulo: "Traseira", orbita: "180deg 84deg" },
      { id: "superior", rotulo: "Superior", orbita: "25deg 9deg" },
    ],
    materialTingivel: "Estofamento - bege areia",
    rotuloCores: "Acabamento ilustrativo",
    cores: [
      { id: "bege", rotulo: "Bege", hex: "#cdb892" },
      { id: "vermelho", rotulo: "Vermelho", hex: "#a82634" },
      { id: "azul", rotulo: "Azul", hex: "#385b8f" },
      { id: "amarelo", rotulo: "Amarelo", hex: "#e6ae1b" },
      { id: "cinza", rotulo: "Cinza", hex: "#54504b" },
    ],
  },
}

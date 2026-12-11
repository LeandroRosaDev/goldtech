import type { Equipamento } from "@/types/site"

// Conteúdo do livreto "Delta - Livreto.pdf" (materiais/equipamentos/delta).
// Arquivos públicos gerados por scripts/equipamentos/preparar_delta.py.
const base = "/equipamentos/delta"

export const delta: Equipamento = {
  slug: "delta",
  nome: "Delta",
  artigo: "o",
  segmento: "Soluções em acessibilidade",
  categoria: "Plataforma elevatória em plano inclinado para escadas retas",
  resumo:
    "A solução perfeita para áreas internas e externas. O Delta une montagem rápida, mecânica robusta de baixa manutenção e um perfil estreito que preserva a circulação da escada.",
  livreto: `${base}/livreto/delta-livreto.pdf`,
  imagens: [
    { src: `${base}/imagens/delta-01.webp`, alt: "Plataforma Delta aberta no alto de uma escada externa, com jardim ao fundo" },
    { src: `${base}/imagens/delta-02.webp`, alt: "Plataforma Delta aberta com piso em chapa xadrez, junto à escada de uma varanda" },
    { src: `${base}/imagens/delta-03.webp`, alt: "Plataforma Delta grafite ao pé de uma escada reta interna, com trilho em aço inoxidável" },
    { src: `${base}/imagens/delta-04.webp`, alt: "Plataforma Delta aberta em área externa, ao lado de uma parede de tijolos", ajuste: "conter" },
    { src: `${base}/imagens/delta-05.webp`, alt: "Plataforma Delta branca recolhida na parede, ao lado de uma escada de madeira" },
    { src: `${base}/imagens/delta-06.webp`, alt: "Plataforma Delta recolhida no alto de uma escada interna, com o trilho fixado na parede" },
    { src: `${base}/imagens/delta-07.webp`, alt: "Plataforma Delta recolhida ao pé de uma escada externa, com trilho sobre suportes", ajuste: "conter" },
    { src: `${base}/imagens/delta-08.webp`, alt: "Plataforma Delta amarela recolhida na parede de concreto de uma escada" },
  ],
  apresentacao: {
    titulo: "Versatilidade em ambientes internos e externos",
    paragrafos: [
      "O elevador de plataforma Delta é a solução ideal para garantir acessibilidade com eficiência tanto em áreas internas quanto externas, adaptando-se com facilidade a diferentes projetos. Com um sistema de montagem rápida e prática, o equipamento permite uma instalação ágil e descomplicada, reduzindo interferências na rotina e preservando a estrutura do ambiente.",
      "Aliando praticidade e durabilidade, o Delta conta com uma mecânica robusta e de baixa manutenção, projetada especialmente para suportar o uso contínuo sem perder desempenho. Essa combinação assegura operação estável, excelente custo-benefício e total confiabilidade no dia a dia, oferecendo tranquilidade e autonomia por muito mais tempo.",
    ],
  },
  motivos: [
    {
      titulo: "Fácil",
      paragrafos: ["Funções automáticas da plataforma e controladores ergonômicos."],
    },
    {
      titulo: "Confortável",
      paragrafos: ["Montagem rápida e baixa manutenção para máxima satisfação."],
    },
    {
      titulo: "Economiza espaço",
      paragrafos: [
        "Design estreito para plataformas de grande largura, com instalação a partir de 890 mm de largura de escada.",
        "Recolhido, ocupa apenas 300 mm a partir da parede, mantendo a escada livre quando o equipamento não está em uso.",
      ],
    },
    {
      titulo: "Funcionamento silencioso",
      paragrafos: [
        "Projetado com um perfil bastante estreito, o elevador se adapta com facilidade aos mais diferentes espaços, inclusive em escadas compactas ou áreas com maior circulação, preservando a passagem livre e a harmonia visual do local.",
        "Além do formato compacto, o equipamento se destaca pela operação silenciosa, garantindo deslocamentos suaves e discretos a qualquer hora do dia.",
      ],
    },
    {
      titulo: "Referência global",
      paragrafos: [
        "Reconhecido como o elevador de plataforma mais vendido do mundo, o Delta é sinônimo de excelência em mobilidade e confiabilidade técnica.",
        "Sua liderança é resultado de um projeto inteligente que une alto desempenho, resistência e flexibilidade para atender às mais variadas exigências arquitetônicas, em residências e em espaços públicos.",
      ],
    },
  ],
  funcoesRotulo: "Operação e trilho",
  funcoesTitulo: "Controle simples, trilho sob medida.",
  funcoes: [
    "Controle remoto via rádio, móvel ou fixado por parafusos.",
    "Unidade manual com cabo espiral.",
    "Joystick integrado na plataforma.",
    "Trilho fabricado em aço, aço inoxidável ou alumínio, conforme a preferência.",
    "Revestimento do aço nas cores padrão RAL 9007 e 7035; opcionalmente, qualquer cor RAL.",
    "Fixação do trilho em suportes ou diretamente na parede.",
  ],
  especificacoes: [
    { rotulo: "Capacidade", valor: "225 kg (opcional 300 kg)" },
    { rotulo: "Dimensões da plataforma (padrão)", valor: "700×750 mm, 750×850 mm, 800×900 mm, 800×1000 mm" },
    { rotulo: "Dimensões da plataforma (especiais)", valor: "Até 900×1300 mm" },
    { rotulo: "Inclinação", valor: "0–52°" },
    { rotulo: "Velocidade", valor: "0,06–0,12 m/s" },
    { rotulo: "Nível de ruído", valor: "Inferior a 60 dB" },
    { rotulo: "Temperatura de operação", valor: "−15 °C a +45 °C" },
    { rotulo: "Largura quando recolhido", valor: "300 mm" },
    { rotulo: "Alimentação elétrica", valor: "1 × 230 V / 50–60 Hz" },
    { rotulo: "Potência do motor", valor: "0,5 kW" },
    { rotulo: "Comprimento máximo do trilho", valor: "30 m" },
  ],
  opcionais: [
    "Versão para áreas externas",
    "Rampa de acesso estendida",
    "Rampa lateral de acesso",
    "Tamanhos especiais de plataforma",
    "Assento rebatível na plataforma",
    "Versão em aço inoxidável",
    "Barras de contato laterais",
    "Sinalização visual",
  ],
  // Câmera e cores do visualizador original (materiais/equipamentos/delta).
  modelo3d: {
    src: `${base}/modelo/delta.glb`,
    srcTrilho: `${base}/modelo/delta-com-trilho.glb`,
    alvo: "0m 0.78m 0.26m",
    alvoTrilho: "0.65m 0.92m 0.16m",
    orbitaPadrao: "25deg 76deg",
    raio: 3.7,
    raioTrilho: 5.5,
    proporcao: 0.78,
    proporcaoTrilho: 1.15,
    raioMinimo: 0.65,
    raioMaximo: 13,
    rotulosTrilho: { mostrar: "Mostrar trilhos", ocultar: "Ocultar trilhos" },
    vistas: [
      { id: "frente", rotulo: "Frente", orbita: "0deg 85deg" },
      { id: "lateral", rotulo: "Lateral", orbita: "90deg 84deg" },
      { id: "traseira", rotulo: "Traseira", orbita: "180deg 84deg" },
      { id: "superior", rotulo: "Superior", orbita: "25deg 9deg" },
    ],
    materialTingivel: "Carenagem pintada",
    rotuloCores: "Acabamento ilustrativo",
    cores: [
      { id: "cinza-prata", rotulo: "Cinza prata", hex: "#c4c9c9" },
      { id: "branco", rotulo: "Branco", hex: "#e9e9e4" },
      { id: "amarelo", rotulo: "Amarelo", hex: "#dfb529" },
      { id: "grafite", rotulo: "Grafite", hex: "#50565b" },
    ],
    animacao: {
      nome: "Recolher e abrir (0=aberto, 2.4=fechado)",
      duracao: 2.4,
      rotulo: "Movimento retrátil",
      abrir: "Abrir plataforma",
      recolher: "Recolher plataforma",
      inicio: "Aberto",
      fim: "Recolhido",
      estadoInicio: "Aberto · embarque",
      estadoMeio: "Recolhimento",
      estadoFim: "Recolhido · compacto",
    },
  },
}

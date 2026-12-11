import type { Equipamento } from "@/types/site"

// Conteúdo do livreto "Essential - Livreto.pdf" (materiais/equipamentos/essential).
// Arquivos públicos gerados por scripts/equipamentos/preparar_essential.py.
const base = "/equipamentos/essential"

export const essential: Equipamento = {
  slug: "essential",
  nome: "Essential",
  artigo: "a",
  segmento: "Soluções em acessibilidade",
  categoria: "Cadeira elevatória para escadas retas",
  resumo:
    "Engenharia de precisão e máximo aproveitamento de espaço. A Essential une elegância, segurança e durabilidade em uma cadeira dobrável para escadas retas.",
  livreto: `${base}/livreto/essential-livreto.pdf`,
  imagens: [
    { src: `${base}/imagens/essential-01.webp`, alt: "Cadeira Essential com estofado bege aberta ao pé de uma escada reta de madeira" },
    { src: `${base}/imagens/essential-02.webp`, alt: "Cadeira Essential aberta junto a uma escada acarpetada com corrimão de madeira" },
    {
      src: `${base}/imagens/essential-03.webp`,
      alt: "Cadeira Essential aberta, com assento, apoios de braço e apoio para os pés estendidos",
      ajuste: "conter",
    },
    {
      src: `${base}/imagens/essential-04.webp`,
      alt: "Cadeira Essential recolhida rente à parede, com assento, braços e apoio para os pés dobrados",
      ajuste: "conter",
    },
    { src: `${base}/imagens/essential-05.webp`, alt: "Cadeira Essential recolhida no alto de uma escada, liberando a passagem" },
    {
      src: `${base}/imagens/essential-06.webp`,
      alt: "Cadeira Essential instalada em uma escada externa, ao lado de uma piscina",
      ajuste: "conter",
    },
  ],
  apresentacao: {
    titulo: "Simplesmente confiável",
    paragrafos: [
      "Desenvolvida para escadas retas, a Essential une elegância, máxima segurança e alta durabilidade em um só projeto.",
      "Com capacidade de até 140 kg, oferece deslocamentos mais tranquilos e devolve autonomia e conforto no dia a dia.",
    ],
  },
  motivos: [
    {
      titulo: "Design dobrável",
      paragrafos: [
        "Mais espaço livre quando você não precisa usar. Em poucos segundos, o assento, os apoios de braço e o apoio para os pés ficam rentes à parede, liberando a escada para o uso normal de todos os moradores.",
        "A estrutura dobrável preserva a amplitude do ambiente e mantém a passagem desobstruída, seja em escadas mais estreitas ou em espaços de grande circulação.",
      ],
    },
    {
      titulo: "Acesso ao pavimento",
      paragrafos: [
        "Transição tranquila em cada chegada. A cadeira chega de forma suave e alinhada ao nível do piso, sem degraus ou desníveis desconfortáveis.",
        "Entrar e sair da cadeira acontece com firmeza e estabilidade, e cada parada se torna uma experiência fluida e livre de esforços.",
      ],
    },
    {
      titulo: "Conforto no transporte",
      paragrafos: [
        "Cada trajeto pensado para o seu bem-estar. O sistema de movimentação estável, suave e silencioso desliza pela escada sem trancos ou vibrações.",
        "A operação discreta preserva o silêncio e a harmonia da casa, do início ao fim do trajeto.",
      ],
    },
  ],
  especificacoes: [
    { rotulo: "Capacidade", valor: "140 kg" },
    { rotulo: "Inclinação", valor: "30°–55°" },
    { rotulo: "Velocidade", valor: "0,08 m/s" },
    { rotulo: "Motor", valor: "24 V CC, alimentado por bateria" },
    { rotulo: "Sistema de acionamento", valor: "Pinhão e cremalheira" },
    { rotulo: "Instalação", valor: "Interior e exterior" },
    { rotulo: "Temperatura de operação", valor: "−15 °C a +45 °C" },
    { rotulo: "Largura dobrada", valor: "273 mm" },
    { rotulo: "Largura desdobrada", valor: "546 mm" },
    { rotulo: "Alimentação elétrica", valor: "1 × 230 V / 50–60 Hz" },
  ],
  versaoExterna: {
    titulo: "Segurança e praticidade ao ar livre",
    texto:
      "Subir ou descer escadas externas não precisa ser uma barreira no dia a dia. Com uma solução pensada para áreas ao ar livre, você aproveita cada espaço da área externa com segurança.",
    itens: [
      "Uso em jardins, varandas e acessos externos",
      "Mais conforto, estabilidade e liberdade ao ar livre",
      "Instalação interior e exterior",
    ],
    imagem: {
      src: `${base}/imagens/essential-06.webp`,
      alt: "Cadeira Essential instalada em uma escada externa, ao lado de uma piscina",
    },
  },
  modelo3d: {
    src: `${base}/modelo/essential.glb`,
    srcTrilho: `${base}/modelo/essential-com-trilho.glb`,
    alvo: "0m 0.6m 0.06m",
    alvoTrilho: "0m 0.83m -0.33m",
    orbitaPadrao: "25deg 76deg",
    raio: 2.4,
    raioTrilho: 3.6,
    proporcao: 0.78,
    proporcaoTrilho: 1.15,
    raioMinimo: 0.65,
    raioMaximo: 13,
    vistas: [
      { id: "frente", rotulo: "Frente", orbita: "0deg 85deg" },
      { id: "lateral", rotulo: "Lateral", orbita: "90deg 84deg" },
      { id: "traseira", rotulo: "Traseira", orbita: "180deg 84deg" },
      { id: "superior", rotulo: "Superior", orbita: "25deg 9deg" },
    ],
    materialTingivel: "Estofado bege",
    rotuloCores: "Cor do estofamento",
    cores: [
      { id: "bege", rotulo: "Bege", hex: "#dbcbb3" },
      { id: "branco", rotulo: "Branco", hex: "#eeeae4" },
      { id: "terracota", rotulo: "Terracota", hex: "#a65e44" },
      { id: "grafite", rotulo: "Grafite", hex: "#50565b" },
    ],
    animacao: {
      nome: "Abrir e recolher",
      duracao: 2.2,
      rotulo: "Movimento retrátil",
      abrir: "Abrir cadeira",
      recolher: "Recolher cadeira",
      inicio: "Aberto",
      fim: "Recolhido",
      estadoInicio: "Aberto · cadeira disponível",
      estadoMeio: "Recolhimento",
      estadoFim: "Recolhido · compacto",
    },
  },
}

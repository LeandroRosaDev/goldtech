import type { Equipamento } from "@/types/site"

// Conteúdo do livreto "Stratos - Livreto.pdf" (materiais/equipamentos/stratos).
// Arquivos públicos gerados por scripts/equipamentos/preparar_stratos.py.
const base = "/equipamentos/stratos"

export const stratos: Equipamento = {
  slug: "stratos",
  nome: "Stratos",
  artigo: "o",
  segmento: "Soluções em acessibilidade",
  categoria: "Plataforma elevatória em plano inclinado para escadas em curvas",
  resumo:
    "Acessibilidade pensada para oferecer autonomia, conforto e confiança. O Stratos acompanha escadas retas ou curvas, em ambientes internos e externos, com design compacto e discreto.",
  livreto: `${base}/livreto/stratos-livreto.pdf`,
  imagens: [
    { src: `${base}/imagens/stratos-01.webp`, alt: "Plataforma Stratos ao pé de uma escada curva, com uma senhora em cadeira de rodas ao lado" },
    { src: `${base}/imagens/stratos-02.webp`, alt: "Plataforma Stratos recolhida junto ao trilho curvo, no alto de uma escada interna" },
    { src: `${base}/imagens/stratos-03.webp`, alt: "Plataforma Stratos aberta em um saguão, com a rampa de acesso estendida" },
    { src: `${base}/imagens/stratos-04.webp`, alt: "Plataforma Stratos aberta ao pé da escada, com faixas amarelas nas rampas e botoeira na parede" },
    { src: `${base}/imagens/stratos-05.webp`, alt: "Plataforma Stratos com assento rebatível, ao pé de uma escada longa", ajuste: "conter" },
    { src: `${base}/imagens/stratos-06.webp`, alt: "Plataforma Stratos recolhida ao lado de uma escada, com botoeira na parede" },
    { src: `${base}/imagens/stratos-07.webp`, alt: "Plataforma Stratos em área externa, com piso em chapa xadrez e trilho em aço inoxidável" },
    { src: `${base}/imagens/stratos-08.webp`, alt: "Plataforma Stratos em aço inoxidável instalada em uma escada externa" },
    { src: `${base}/imagens/stratos-09.webp`, alt: "Plataforma Stratos recolhida em trilho fixado na parede de uma escada" },
  ],
  apresentacao: {
    titulo: "Versatilidade em qualquer espaço",
    paragrafos: [
      "O Stratos é uma plataforma elevatória versátil, desenvolvida para oferecer alto desempenho tanto em áreas internas quanto externas. Ideal para residências e também para locais públicos, o equipamento adapta-se com precisão a escadas retas ou curvas, acompanhando o formato do ambiente para garantir deslocamentos seguros, suaves e eficientes em diferentes configurações arquitetônicas.",
      "Com um design compacto e elegante, o Stratos permite a instalação na maioria dos espaços sem comprometer a circulação ou exigir grandes intervenções na estrutura do local. Sua estética discreta integra-se com harmonia a variados estilos de ambientes, unindo funcionalidade, autonomia e sofisticação no dia a dia.",
    ],
  },
  motivos: [
    {
      titulo: "Eficiente",
      paragrafos: ["Instalação rápida e econômica em ambientes internos e externos."],
    },
    {
      titulo: "Corrimão",
      paragrafos: ["O tubo superior de guia permanece limpo e serve como um corrimão confortável."],
    },
    {
      titulo: "Estável",
      paragrafos: ["A mecânica robusta da plataforma e os trilhos estáveis garantem um funcionamento seguro."],
    },
    {
      titulo: "Escadas retas ou curvas",
      paragrafos: [
        "Sua engenharia versátil permite acompanhar com precisão o traçado de escadas retas ou curvas, oferecendo uma solução de acessibilidade sob medida para cada projeto.",
        "O design compacto economiza espaço e facilita a instalação sem comprometer a circulação do local, eliminando barreiras arquitetônicas e proporcionando mais autonomia e qualidade de vida no dia a dia.",
      ],
    },
  ],
  funcoesRotulo: "Operação e trilho",
  funcoesTitulo: "Controle simples, trilho sob medida.",
  funcoes: [
    "Controle remoto via rádio, móvel ou fixado por parafusos.",
    "Unidade manual com cabo espiral.",
    "Joystick integrado na plataforma.",
    "Trilho fabricado em aço ou aço inoxidável, conforme a preferência.",
    "Revestimento do aço nas cores padrão RAL 9007 e 7035; opcionalmente, qualquer cor RAL.",
    "Fixação do trilho em suportes ou diretamente na parede.",
  ],
  especificacoes: [
    { rotulo: "Capacidade", valor: "225 kg (opcional 300 kg)" },
    { rotulo: "Dimensões da plataforma (padrão)", valor: "700×750 mm, 750×850 mm, 800×900 mm, 800×1000 mm" },
    { rotulo: "Dimensões da plataforma (especiais)", valor: "Até 900×1300 mm" },
    { rotulo: "Inclinação", valor: "0–47°" },
    { rotulo: "Velocidade", valor: "0,06–0,1 m/s" },
    { rotulo: "Nível de ruído", valor: "Abaixo de 60 dB" },
    { rotulo: "Temperatura de operação", valor: "−15 °C a +45 °C" },
    { rotulo: "Largura quando recolhido", valor: "360 mm" },
    { rotulo: "Alimentação elétrica", valor: "1 × 230 V / 50–60 Hz" },
    { rotulo: "Potência do motor", valor: "0,5 kW" },
    { rotulo: "Comprimento máximo do trilho", valor: "35 m" },
  ],
  opcionais: [
    "Versão para áreas externas",
    "Rampa de acesso estendida",
    "Rampa de acesso lateral",
    "Tamanhos especiais de plataforma",
    "Assento rebatível na plataforma",
    "Versão em aço inoxidável",
    "Cor RAL especial",
  ],
  // Câmera e cores do visualizador original (WHEEL-visualizador-3D.html).
  modelo3d: {
    src: `${base}/modelo/stratos.glb`,
    srcTrilho: `${base}/modelo/stratos-com-trilho.glb`,
    alvo: "0m 0.6m 0.36m",
    alvoTrilho: "0.73m 0.95m 0.04m",
    orbitaPadrao: "25deg 76deg",
    raio: 3.4,
    raioTrilho: 6,
    proporcao: 0.78,
    proporcaoTrilho: 1.15,
    raioMinimo: 0.65,
    raioMaximo: 13,
    rotulosTrilho: { mostrar: "Mostrar trilho curvo", ocultar: "Ocultar trilho curvo" },
    vistas: [
      { id: "frente", rotulo: "Frente", orbita: "0deg 85deg" },
      { id: "lateral", rotulo: "Lateral", orbita: "90deg 84deg" },
      { id: "traseira", rotulo: "Traseira", orbita: "180deg 84deg" },
      { id: "superior", rotulo: "Superior", orbita: "25deg 9deg" },
    ],
    materialTingivel: "Carenagem pintada",
    rotuloCores: "Acabamento ilustrativo",
    cores: [
      { id: "branco", rotulo: "Branco perolado", hex: "#dddcd6" },
      { id: "prata", rotulo: "Prata", hex: "#adb7bc" },
      { id: "azul", rotulo: "Azul petróleo", hex: "#31576b" },
      { id: "grafite", rotulo: "Grafite", hex: "#50565b" },
    ],
    animacao: {
      nome: "Abertura e recolhimento",
      duracao: 2.4,
      rotulo: "Movimento retrátil",
      abrir: "Abrir plataforma",
      recolher: "Recolher plataforma",
      inicio: "Aberto",
      fim: "Recolhido",
      estadoInicio: "Aberto · plataforma estendida",
      estadoMeio: "Recolhimento",
      estadoFim: "Recolhido · compacto",
    },
  },
}

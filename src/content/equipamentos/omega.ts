import type { Equipamento } from "@/types/site"

// Conteúdo do livreto "Omega - Livreto.pdf" (materiais/equipamentos/omega).
// Arquivos públicos gerados por scripts/equipamentos/preparar_omega.py.
const base = "/equipamentos/omega"

export const omega: Equipamento = {
  slug: "omega",
  nome: "Omega",
  artigo: "o",
  segmento: "Soluções em acessibilidade",
  categoria: "Elevador de plataforma para escadas",
  resumo:
    "O especialista para escadas muito estreitas. Com tração por cabo, o Omega pode ser instalado mesmo em escadas muito íngremes e estreitas.",
  livreto: `${base}/livreto/omega-livreto.pdf`,
  imagens: [
    { src: `${base}/imagens/omega-01.webp`, alt: "Plataforma Omega branca aberta ao pé de uma escada curva de madeira" },
    { src: `${base}/imagens/omega-02.webp`, alt: "Plataforma Omega recolhida ao pé de uma escadaria larga, com o trilho acompanhando o corrimão" },
    { src: `${base}/imagens/omega-03.webp`, alt: "Plataforma Omega recolhida, com a marca Goldtech, ao lado de uma escada reta" },
    { src: `${base}/imagens/omega-04.webp`, alt: "Mulher sentada no assento rebatível da plataforma Omega em uma escada externa" },
    { src: `${base}/imagens/omega-05.webp`, alt: "Plataforma Omega recolhida junto a uma escada curva com degraus de granito" },
    { src: `${base}/imagens/omega-06.webp`, alt: "Plataforma Omega em grafite, aberta em uma escada externa" },
    {
      src: `${base}/imagens/omega-07.webp`,
      alt: "Plataforma Omega aberta, com a marca Goldtech, ao pé de uma escada interna",
      ajuste: "conter",
    },
    { src: `${base}/imagens/omega-08.webp`, alt: "Plataforma Omega com piso em alumínio antiderrapante, aberta em área externa" },
    { src: `${base}/imagens/omega-09.webp`, alt: "Plataforma Omega recolhida ao lado de uma escada de pedra" },
    { src: `${base}/imagens/omega-10.webp`, alt: "Plataforma Omega em grafite, aberta na entrada de um prédio comercial" },
    { src: `${base}/imagens/omega-11.webp`, alt: "Plataforma Omega aberta ao pé de uma escada interna estreita" },
    { src: `${base}/imagens/omega-12.webp`, alt: "Plataforma Omega instalada em uma escada externa ao lado de uma garagem" },
  ],
  apresentacao: {
    titulo: "Para escadas desafiadoras",
    paragrafos: [
      "Com sistema de tração por cabo, o Omega pode ser instalado mesmo em escadas muito íngremes e estreitas.",
      "O trilho é fabricado em aço ou aço inoxidável e pode ser montado sobre suportes ou na parede. As cores padrão do revestimento são RAL 9007 e RAL 7035, e qualquer cor RAL está disponível como opção.",
    ],
  },
  motivos: [
    {
      titulo: "Versátil",
      paragrafos: [
        "Com sistema de tração por cabo, o equipamento pode ser instalado mesmo em escadas muito íngremes e estreitas.",
      ],
    },
    {
      titulo: "Resistente",
      paragrafos: [
        "Desempenho sem interrupções. Sem baterias, entrega energia contínua para longas distâncias e rotinas de uso intenso.",
      ],
    },
    {
      titulo: "Compacto",
      paragrafos: [
        "Aproveitamento máximo do espaço. Com estrutura estreita, o equipamento adapta-se perfeitamente a escadas muito estreitas.",
      ],
    },
  ],
  funcoesRotulo: "Operação",
  funcoesTitulo: "Três formas de comandar.",
  funcoes: [
    "Controle remoto via rádio, móvel ou fixado por parafusos.",
    "Unidade manual com cabo espiral.",
    "Joystick integrado na plataforma.",
  ],
  especificacoes: [
    { rotulo: "Capacidade", valor: "225 kg (opcional 300 kg)" },
    { rotulo: "Comprimento máximo", valor: "85 m" },
    { rotulo: "Tamanho máximo da plataforma", valor: "Largura 900 mm · Comprimento 1300 mm" },
    { rotulo: "Inclinação", valor: "0–67°" },
    { rotulo: "Velocidade", valor: "0,06–0,15 m/s" },
    { rotulo: "Nível de ruído", valor: "Inferior a 60 dB" },
    { rotulo: "Alimentação elétrica", valor: "1 × 230 V ou 3 × 400 V" },
    {
      rotulo: "Tratamento de superfície",
      valor: "Revestido em RAL 9007 ou 7035; todas as cores RAL opcionais; aço inoxidável opcional",
    },
  ],
  opcionais: [
    "Versão para áreas externas",
    "Diferentes opções de montagem",
    "Tamanhos especiais de plataforma",
    "Assento rebatível na plataforma",
    "Comando externo com botões grandes",
    "Rampa lateral",
    "Cor RAL especial",
  ],
  modelo3d: {
    src: `${base}/modelo/omega.glb`,
    srcTrilho: `${base}/modelo/omega-com-trilho.glb`,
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
      { id: "branco-perolado", rotulo: "Branco perolado", hex: "#dddcd6" },
      { id: "prata", rotulo: "Prata", hex: "#adb7bc" },
      { id: "azul-petroleo", rotulo: "Azul petróleo", hex: "#31576b" },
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
      estadoInicio: "Aberto · plataforma estendida",
      estadoMeio: "Recolhimento",
      estadoFim: "Recolhido · compacto",
    },
  },
}

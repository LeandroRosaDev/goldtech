import type { Equipamento } from "@/types/site"

// Conteúdo do livreto "AC02 - Livreto.pdf" (lâmina técnica e comercial), em
// materiais/equipamentos/AC02 LÂMINA TÉCNICA. Arquivos públicos gerados por
// scripts/equipamentos/preparar_ac02.py. O endereço /ac02-lamina-comercial
// redireciona para esta página (next.config.ts): o livreto é um só.
const base = "/equipamentos/ac02"

const notaMedidas =
  "Medidas em metros (largura × comprimento). A largura é sempre a medida perpendicular à torre."

export const ac02: Equipamento = {
  slug: "ac02-lamina-tecnica",
  nome: "AC02",
  artigo: "a",
  segmento: "Soluções em acessibilidade",
  categoria: "Plataforma elevatória para desníveis de até 2 metros",
  resumo:
    "Acessibilidade eficiente para desníveis de até 2 metros, com deslocamento suave e estável, instalação em 1 dia e sem necessidade de poço.",
  livreto: `${base}/livreto/ac02-livreto.pdf`,
  chamadaFinal: "A AC02 sob medida para o seu desnível.",
  imagens: [
    {
      src: `${base}/imagens/ac02-01.webp`,
      alt: "Plataforma AC02 com a portinhola fechada ao lado de uma escada com corrimão de inox, na entrada de um prédio",
    },
    {
      src: `${base}/imagens/ac02-02.webp`,
      alt: "Plataforma AC02 parada no pavimento superior, ao lado da escada de acesso a um prédio, com a portinhola inferior de vidro",
    },
    {
      src: `${base}/imagens/ac02-03.webp`,
      alt: "Portinhola de vidro com símbolo de acessibilidade e torre da plataforma AC02 em uma área externa",
    },
    {
      src: `${base}/imagens/ac02-04.webp`,
      alt: "Plataforma AC02 na fachada de um galpão, ao lado de uma escada metálica amarela",
    },
    {
      src: `${base}/imagens/ac02-05.webp`,
      alt: "Plataforma AC02 com entrada e saída opostas e portinholas em chapa de aço, junto a uma escada",
    },
    {
      src: `${base}/imagens/ac02-06.webp`,
      alt: "Vista panorâmica da plataforma AC02 ao lado de uma escada revestida em cerâmica, com corrimão branco",
      ajuste: "conter",
    },
    {
      src: `${base}/imagens/ac02-07.webp`,
      alt: "Vista panorâmica da plataforma AC02 com portinhola de vidro, entre um jardim e a escada de acesso",
      ajuste: "conter",
    },
    {
      src: `${base}/imagens/ac02-08.webp`,
      alt: "Ilustração da estrutura da AC02: torre, plataforma e portinholas dos pavimentos inferior e superior",
      ajuste: "conter",
    },
  ],
  apresentacao: {
    titulo: "Acessibilidade eficiente para desníveis de até 2 metros",
    paragrafos: [
      "A Plataforma Elevatória AC02 foi desenvolvida especialmente para vencer desníveis de até 2 metros com praticidade, segurança e um excelente custo-benefício. Projetada para tornar a locomoção mais simples e independente, ela oferece deslocamentos suaves e estáveis, eliminando barreiras arquitetônicas com total confiabilidade no dia a dia.",
      "Versátil e funcional, a AC02 adapta-se com facilidade tanto a ambientes internos quanto externos, atendendo com eficiência a espaços residenciais, comerciais ou institucionais. Com diversas opções de configuração, o equipamento pode ser ajustado às características e exigências de cada projeto, garantindo uma integração harmoniosa ao local, alta durabilidade e mais autonomia para todos os usuários.",
    ],
  },
  linhas: [
    {
      nome: "Entrada e saída opostas",
      subtitulo: "Portinholas em lados opostos da plataforma",
      descricao: `${notaMedidas} A base de 0,84 × 1,20 m é para uso exclusivamente residencial e não é permitida em algumas regiões: consulte a central de vendas.`,
      itens: [
        { titulo: "Base 0,84 × 1,20 m", texto: "Caixa de corrida de 1,32 × 1,25 m · uso residencial" },
        { titulo: "Base 0,90 × 1,40 m", texto: "Caixa de corrida de 1,38 × 1,45 m" },
      ],
    },
    {
      nome: "Entrada e saída adjacentes",
      subtitulo: "Portinholas a 90°",
      descricao: notaMedidas,
      itens: [{ titulo: "Base 1,10 × 1,40 m", texto: "Caixa de corrida de 1,62 × 1,45 m" }],
    },
    {
      nome: "Medidas da torre",
      subtitulo: "Largura de 1,22 m e profundidade de 0,28 m em todos os modelos",
      descricao: "Percurso e altura da torre, em metros, conforme o modelo.",
      itens: [
        { titulo: "V120", texto: "Percurso de 1,20 m · torre com 1,87 m de altura" },
        { titulo: "V160", texto: "Percurso de 1,60 m · torre com 2,27 m de altura" },
        { titulo: "V200", texto: "Percurso de 2,00 m · torre com 2,67 m de altura" },
        { titulo: "V230", texto: "Percurso de 2,30 m · torre com 2,99 m de altura" },
      ],
    },
  ],
  motivos: [
    {
      titulo: "Desníveis de até 2 metros",
      paragrafos: [
        "Projetada especialmente para vencer pequenos percursos verticais com agilidade, suavidade e conforto, com perfeita ergonomia no uso diário.",
        "Facilita a circulação de pessoas com mobilidade reduzida, trazendo mais autonomia para acessos que antes representavam barreiras.",
      ],
    },
    {
      titulo: "Configurações e proteção",
      paragrafos: [
        "Diversas possibilidades de configuração para se ajustar exatamente ao seu projeto: portas grandes ou pequenas, flap, base antiesmagamento e outros recursos de proteção.",
        "Essa flexibilidade entrega o melhor custo-benefício, com segurança durante todo o trajeto e tranquilidade no uso contínuo.",
      ],
    },
    {
      titulo: "Ambientes internos e externos",
      paragrafos: [
        "Pode ser instalada em áreas internas ou externas e se adapta a diferentes tipos de edificação.",
        "Ideal para residências, condomínios, bancos, escolas, shoppings, clínicas e comércios em geral, com boa integração ao espaço.",
      ],
    },
    {
      titulo: "Obra simples e instalação em 1 dia",
      paragrafos: [
        "Não demanda poço: dispensa escavações e grandes alterações na obra civil, e se adapta a edificações novas ou existentes, preservando o layout do ambiente.",
        "A montagem é ágil e coloca a plataforma em funcionamento em apenas um dia, com operação econômica e baixo consumo de energia.",
      ],
    },
  ],
  funcoesRotulo: "Obra civil e elétrica",
  funcoesTitulo: "O que preparar para a instalação.",
  funcoes: [
    "Caixa de corrida (enclausuramento) em alvenaria ou estrutura metálica, executada pelo cliente. As dimensões dependem da base da plataforma, das aberturas das portas e da disposição da torre.",
    "Rebaixo de 10 cm em toda a área interna da caixa de corrida, em relação ao piso acabado do pavimento térreo. Sem rebaixo, é necessário o acessório Rampa.",
    "Dreno para evitar o acúmulo de chuva (instalação externa) ou de água da lavagem do piso (instalação interna).",
    "Viga de concreto no piso para fixar a torre, capaz de suportar as cargas estáticas e dinâmicas.",
    "Parede de sustentação atrás da torre, obrigatória, para suportar as cargas informadas no projeto executivo.",
    "Concreto reforçado para o chumbamento das portas do pavimento térreo e do pavimento superior.",
    "Fechamentos, parapeitos e guarda-corpos ao redor da plataforma, por conta do cliente.",
    "Ponto de alimentação para a iluminação da área da plataforma, com eletroduto, fiação e lâmpada adequadas.",
    "Quadro de distribuição exclusivo para a plataforma, com os componentes indicados no diagrama unifilar do projeto executivo.",
    "Construção da caixa de corrida de acordo com as normas vigentes.",
  ],
  especificacoes: [
    { rotulo: "Capacidade", valor: "325 kg" },
    { rotulo: "Acionamento", valor: "Fuso elétrico" },
    { rotulo: "Movimentação", valor: "Joystick com pressionamento constante" },
    { rotulo: "Percurso", valor: "Até 2 m · 2 paradas" },
    { rotulo: "Velocidade", valor: "2,5 m/min" },
    { rotulo: "Tensão", valor: "220 V monofásica" },
    { rotulo: "Potência do motor", valor: "750 W" },
    { rotulo: "Tamanhos de cabina", valor: "0,84 × 1,20 m · 0,90 × 1,40 m · 1,10 × 1,40 m" },
    { rotulo: "Itens de segurança", valor: "Base antiesmagamento" },
    { rotulo: "Normas atendidas", valor: "NBR 9050 e NBR ISO 9386-1:2013" },
    { rotulo: "Rebaixo", valor: "10 cm (ou acessório Rampa)" },
    { rotulo: "Estrutura", valor: "Aço galvanizado com pintura eletrostática a pó" },
  ],
  opcionais: [
    "Rampa (dispensa o rebaixo de 10 cm)",
    "Portinholas em acrílico",
    "Flap",
    "Porta grande no pavimento inferior",
  ],
  versaoExterna: {
    titulo: "Estrutura robusta para sol e chuva",
    texto:
      "Alta proteção contra corrosão, garantindo durabilidade e segurança mesmo em áreas expostas ao tempo.",
    itens: [
      "Pintura eletrostática a pó com proteção UVA/UVB, contra o desgaste climático e o desbotamento",
      "Estrutura fabricada em aço galvanizado",
      "Parafusos em aço inoxidável, resistentes à ferrugem e à umidade",
    ],
    imagem: {
      src: `${base}/imagens/ac02-03.webp`,
      alt: "Plataforma AC02 instalada em área externa, com portinhola de vidro e torre em aço pintado",
    },
  },
  modelo3d: {
    src: `${base}/modelo/ac02.glb`,
    srcTrilho: `${base}/modelo/ac02-com-entorno.glb`,
    alvo: "-0.14m 1.04m 0m",
    alvoTrilho: "0.15m 0.75m 0.05m",
    orbitaPadrao: "43deg 73deg",
    raio: 4.9,
    raioTrilho: 7.8,
    proporcao: 0.78,
    proporcaoTrilho: 1.15,
    raioMinimo: 0.65,
    raioMaximo: 13,
    rotulosTrilho: { mostrar: "Mostrar instalação", ocultar: "Ocultar instalação" },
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
      nome: "Ciclo AC02 - inferior, subida, superior",
      duracao: 8,
      rotulo: "Movimentação vertical e portinholas",
      inicio: "Inferior · aberta",
      fim: "Superior · aberta",
      // Começa no piso inferior com a portinhola fechada, como o visualizador original.
      inicial: 0.2,
      tempoPercurso: 8,
      acoes: [
        { rotulo: "Descer", destinos: [{ de: 0, ate: 1, para: 0.2 }] },
        { rotulo: "Subir", destinos: [{ de: 0, ate: 1, para: 0.8 }] },
        {
          rotulo: "Abrir portinhola",
          destinos: [
            { de: 0, ate: 0.2, para: 0 },
            { de: 0.8, ate: 1, para: 1 },
          ],
        },
        {
          rotulo: "Fechar portinhola",
          destinos: [
            { de: 0, ate: 0.2, para: 0.2 },
            { de: 0.8, ate: 1, para: 0.8 },
          ],
        },
      ],
      estados: {
        pontos: [
          { em: 0, texto: "Piso inferior · portinhola aberta" },
          { em: 0.2, texto: "Piso inferior · portinhola fechada" },
          { em: 0.8, texto: "Piso superior · portinhola fechada" },
          { em: 1, texto: "Piso superior · portinhola aberta" },
        ],
        trechos: [
          { texto: "Piso inferior · portinhola em movimento" },
          { texto: "Em trânsito", valor: { ate: 120, unidade: "cm", suave: true } },
          { texto: "Piso superior · portinhola em movimento" },
        ],
      },
    },
  },
}

import type { Equipamento } from "@/types/site"

// Conteúdo do livreto "AC08 -  revisão.pdf" (materiais/equipamentos/hidraulica cabinada).
// Arquivos públicos gerados por scripts/equipamentos/preparar_ac08.py.
// Sem modelo 3D e sem realidade aumentada: página só de apresentação.
const base = "/equipamentos/ac08-hidraulica-cabinada"

// Medidas mínimas da p.3 (em metros, largura × comprimento). Iguais para portas opostas e unilateral.
const medidasPadrao = [
  {
    titulo: "Cabina 0,80 × 1,20 m",
    texto: "1 passageiro · 325 kg · caixa de corrida de 1,28 × 1,30 m",
  },
  {
    titulo: "Cabina 0,90 × 1,40 m",
    texto: "2 passageiros · 325 kg · caixa de corrida de 1,40 × 1,50 m",
  },
  {
    titulo: "Cabina 1,10 × 1,40 m",
    texto: "2 passageiros · 325 kg · caixa de corrida de 1,55 × 1,55 m",
  },
]

const notaMedidas = "Medidas mínimas no prumo, em metros (largura × comprimento). Última altura: 2,40 m."

export const ac08: Equipamento = {
  slug: "ac08-hidraulica-cabinada",
  nome: "AC08 Hidráulica Cabinada",
  artigo: "a",
  segmento: "Soluções em acessibilidade",
  categoria: "Plataforma elevatória vertical cabinada",
  resumo:
    "Engenharia que conecta espaços. Transporte vertical fechado e protegido, com projeto integrado à obra e à arquitetura, para percursos de até 4 metros.",
  livreto: `${base}/livreto/ac08-livreto.pdf`,
  chamadaFinal: "A AC08 Hidráulica Cabinada sob medida para o seu projeto.",
  imagens: [
    {
      src: `${base}/imagens/ac08-01.webp`,
      alt: "Plataforma AC08 com a porta aberta em uma área externa, mostrando a cabina fechada por dentro",
      ajuste: "conter",
    },
    { src: `${base}/imagens/ac08-02.webp`, alt: "Plataforma AC08 com a porta aberta em um ambiente residencial de piso de madeira" },
    { src: `${base}/imagens/ac08-03.webp`, alt: "Porta da plataforma AC08 com símbolo de acessibilidade, ao lado de uma sala de espera" },
    {
      src: `${base}/imagens/ac08-04.webp`,
      alt: "Plataforma AC08 com a porta aberta em um acesso externo de concreto",
      ajuste: "conter",
    },
    { src: `${base}/imagens/ac08-05.webp`, alt: "Plataforma AC08 aberta ao lado de uma escada, com a cabina iluminada" },
    {
      src: `${base}/imagens/ac08-06.webp`,
      alt: "Ilustração da estrutura: caixa de corrida com porta inferior e superior, quadro de comando e unidade hidráulica",
      ajuste: "conter",
    },
  ],
  apresentacao: {
    titulo: "Transporte vertical protegido e integrado à arquitetura",
    paragrafos: [
      "A Plataforma Cabinada é projetada especialmente para edificações em que o percurso, a exposição do equipamento ou as características do local exigem uma solução de transporte vertical fechada e protegida. Essa configuração oferece mais conforto, estabilidade e segurança durante todo o deslocamento, sem comprometer o desempenho ou o bem-estar dos usuários.",
      "Para garantir um resultado sob medida, cada projeto considera os detalhes técnicos do ambiente: caixa de corrida, acessos, estrutura disponível, acabamentos e a interface com a obra civil. Assim, a acessibilidade é resolvida com precisão, segurança e harmonia, integrando o equipamento à arquitetura do imóvel de maneira natural.",
    ],
  },
  linhas: [
    {
      nome: "Entrada e saída opostas",
      subtitulo: "Portas em lados opostos da cabina",
      descricao: notaMedidas,
      itens: medidasPadrao,
    },
    {
      nome: "Entrada e saída unilateral",
      subtitulo: "Entrada e saída pela mesma porta",
      descricao: notaMedidas,
      itens: medidasPadrao,
    },
    {
      nome: "Entrada e saída adjacentes",
      subtitulo: "Portas a 90°",
      descricao: notaMedidas,
      itens: [
        {
          titulo: "Cabina 1,10 × 1,40 m",
          texto: "2 passageiros · 325 kg · caixa de corrida de 1,60 × 1,55 m",
        },
      ],
    },
  ],
  motivos: [
    {
      titulo: "Solução vertical protegida",
      paragrafos: [
        "Indicada para projetos em que o percurso, a exposição do equipamento ou o perfil da edificação exigem uma estrutura fechada e segura.",
        "A cabina fechada, com paredes altas, teto e iluminação, percorre uma caixa de corrida fechada em todo o trajeto.",
      ],
    },
    {
      titulo: "Projeto integrado à obra",
      paragrafos: [
        "Estudo técnico completo que alinha caixa de corrida, acessos, estrutura disponível, acabamento e interface com a obra civil.",
      ],
    },
    {
      titulo: "Harmonia com a arquitetura",
      paragrafos: [
        "Resolve a acessibilidade entre pavimentos com visual integrado, mantendo o equipamento em sintonia com o restante do ambiente.",
      ],
    },
    {
      titulo: "Acessibilidade para diferentes ambientes",
      paragrafos: [
        "Atende tanto edificações residenciais quanto espaços comerciais e institucionais, com alto desempenho em locais de fluxo variado, como bancos, escolas, restaurantes e shoppings.",
        "Mais do que facilitar a circulação vertical, promove inclusão, autonomia e praticidade para todos os usuários e valoriza o imóvel.",
      ],
    },
  ],
  funcoesRotulo: "Obra civil e elétrica",
  funcoesTitulo: "O que preparar para a instalação.",
  funcoes: [
    "Caixa de corrida (enclausuramento) em alvenaria ou estrutura metálica, executada pelo cliente, para desníveis de até 4 m. As dimensões dependem da base da plataforma, das aberturas das portas e da disposição da torre.",
    "Rebaixo (poço) de 15 cm em toda a área interna da caixa de corrida, em relação ao piso acabado do patamar inferior, com laje de concreto no fundo. Sem rebaixo, é necessário o acessório Rampa.",
    "Vigas de concreto na parede para fixar a torre, capazes de suportar as cargas estáticas e dinâmicas. Dimensões, posição e cargas são informadas no projeto executivo.",
    "Quadro de distribuição exclusivo para a plataforma, com os componentes indicados no diagrama unifilar do projeto executivo.",
    "Eletrocalhas entre o quadro de comando e a unidade hidráulica, e entre a unidade hidráulica e o pistão da torre, instaladas pelo cliente.",
    "Ponto de alimentação para a iluminação da área da plataforma, com eletroduto, fiação e lâmpadas adequadas.",
    "Construção da caixa de corrida de acordo com as normas vigentes.",
  ],
  especificacoes: [
    { rotulo: "Capacidade", valor: "325 kg" },
    { rotulo: "Acionamento", valor: "Botão de pressão constante ou joystick" },
    { rotulo: "Movimentação", valor: "Hidráulica 2:1" },
    { rotulo: "Percurso", valor: "Até 4 m (até 3 paradas)" },
    { rotulo: "Velocidade", valor: "6 m/min" },
    { rotulo: "Tensão", valor: "220 V ou 380 V trifásico" },
    { rotulo: "Potência", valor: "2,2 kW" },
    { rotulo: "Cabina", valor: "Fechada, com paredes altas, teto e iluminação" },
    { rotulo: "Material", valor: "Aço com pintura eletrostática" },
    { rotulo: "Caixa de corrida", valor: "Fechada em todo o percurso" },
    { rotulo: "Itens de segurança", valor: "Freios de arcada, sensores de porta e nivelamento" },
    { rotulo: "Rebaixo (poço)", valor: "15 cm" },
    { rotulo: "Última altura", valor: "2,40 m" },
    { rotulo: "Quadro de comando (L × A × P)", valor: "0,45 × 0,28 × 0,19 m" },
    { rotulo: "Unidade hidráulica (L × A × P)", valor: "0,73 × 0,34 × 0,24 m" },
    { rotulo: "Distância da unidade hidráulica", valor: "Até 6 m da caixa de corrida (recomendado)" },
  ],
  opcionais: ["Interfone", "Rampa (dispensa o rebaixo de 15 cm)"],
}

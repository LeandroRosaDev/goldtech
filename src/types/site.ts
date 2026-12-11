export type FloorId = "00" | "01" | "02" | "03" | "04" | "05" | "06" | "07"

export type SectionBackground = "white" | "mist" | "graphite" | "image"

export type SectionId =
  | "hero"
  | "indicadores"
  | "sobre"
  | "servicos"
  | "experiencia"
  | "diferenciais"
  | "tecnologia"
  | "modernizacao"
  | "universo"
  | "clientes"
  | "projetos"
  | "equipe"
  | "conteudos"
  | "cta"
  | "contato"
  | "localizacao"

export type SeoFields = {
  title?: string
  description?: string
}

export type HomeSection = {
  id: SectionId
  anchor: string
  ativo: boolean
  ordem: number
  titulo: string
  subtitulo?: string
  tema?: string
  fundo: SectionBackground
  imagem?: string
  video?: string
  conteudo?: unknown
  botaoTexto?: string
  botaoLink?: string
  seo?: SeoFields
  dataInicio?: string | null
  dataFim?: string | null
  andar?: FloorId
}

export type Dated = {
  ativo: boolean
  dataInicio?: string | null
  dataFim?: string | null
}

export type Banner = Dated & {
  id: string
  ordem: number
  rotulo: string
  linhas: [string, string]
  apoio: string
  botaoPrimarioTexto: string
  botaoPrimarioLink: string
  botaoSecundarioTexto: string
  botaoSecundarioLink: string
  imagem?: string
  video?: string
  variante?: string
}

export type ContatoCanal = {
  rotulo: string
  telefone: string
  href: string
}

export type EmailCanal = {
  rotulo: string
  email: string
}

export type SiteConfig = {
  nome: string
  /** Domínio de produção, sem barra final. Usado nos QR Codes. */
  url: string
  frase: string
  telefone: string
  telefoneHref: string
  whatsapp: string
  whatsappHref: string
  email: string
  emails: EmailCanal[]
  contatos: ContatoCanal[]
  horario: string
  endereco: string
}

export type SeoConfig = {
  title: string
  description: string
}

export type Indicador = {
  id: string
  valor: number
  prefixo?: string
  sufixo?: string
  rotulo: string
}

export type Pilar = {
  titulo: string
  texto: string
  icone: "shield" | "precision" | "cpu"
}

export type Institucional = {
  rotulo: string
  titulo: string
  corpo: string
  historia: string[]
  linkTexto: string
  link: string
  imagem?: string
  video?: string
  pilares: Pilar[]
}

export type Servico = {
  slug: string
  titulo: string
  frase: string
  descricao: string
  inclui: string[]
  paraQuem: string
  imagem?: string
}

export type EquipamentoImagem = {
  src: string
  alt: string
  /** "conter": mostra a foto inteira (para fotos fora do 4:3, ex.: verticais). Padrão: cobrir. */
  ajuste?: "conter"
}

export type TituloTexto = {
  titulo: string
  texto: string
}

/** Uma vista pré-definida da câmera, no formato do model-viewer ("25deg 81deg"). */
export type Vista3D = {
  id: string
  rotulo: string
  /** Ângulo horizontal e vertical da câmera, ex.: "0deg 86deg". */
  orbita: string
}

export type Cor3D = {
  id: string
  rotulo: string
  hex: string
}

export type Modelo3D = {
  /** GLB principal (equipamento isolado). */
  src: string
  /** GLB alternativo com o trilho (botão "Mostrar trilho"). */
  srcTrilho?: string
  /** Ponto para onde a câmera olha, ex.: "0m 0.55m 0.03m". */
  alvo: string
  /** Vista inicial e do botão "Restaurar". */
  orbitaPadrao: string
  /** Distância da câmera em metros, sem e com trilho. */
  raio: number
  raioTrilho?: number
  /** Alvo da câmera com o trilho visível (padrão: o mesmo `alvo`). */
  alvoTrilho?: string
  /**
   * Largura/altura mínima de tela que cabe o modelo sem afastar a câmera (padrão .78).
   * Em telas mais estreitas (celular em pé) o raio é aumentado na mesma proporção.
   */
  proporcao?: number
  proporcaoTrilho?: number
  /** Limites do zoom em metros (padrão 0,78 a 4,4). */
  raioMinimo?: number
  raioMaximo?: number
  /** Textos do botão do trilho (padrão "Mostrar trilho" / "Ocultar trilho"). */
  rotulosTrilho?: { mostrar: string; ocultar: string }
  vistas: Vista3D[]
  /** Material do GLB que recebe as cores (estofado, carenagem…). */
  materialTingivel?: string
  rotuloCores?: string
  cores?: Cor3D[]
  /** Movimento do equipamento (ex.: abrir e recolher a plataforma), controlado pelo site. */
  animacao?: Animacao3D
}

/**
 * Animação do GLB tocada por porcentagem: 0 = início (ex.: aberto), 1 = fim (ex.: recolhido).
 *
 * Forma simples (dois botões, 0% e 100%): `abrir`/`recolher` e `estadoInicio`/`estadoMeio`/`estadoFim`.
 * Forma com paradas (ex.: AC02, que desce, sobe e abre a portinhola do piso em que está):
 * `acoes` e `estados`.
 */
export type Animacao3D = {
  /** Nome da animação dentro do GLB. */
  nome: string
  /** Duração da animação no GLB, em segundos. */
  duracao: number
  /** Título do grupo de controles, ex.: "Movimento retrátil". */
  rotulo: string
  /** Pontas do controle deslizante, ex.: "Aberto" / "Recolhido". */
  inicio: string
  fim: string
  /** Porcentagem em que o modelo começa (padrão 0). */
  inicial?: number
  /** Segundos para ir de 0 a 100% nos botões e no ciclo (padrão 2,4). */
  tempoPercurso?: number
  /** Forma simples: botões, ex.: "Abrir plataforma" (vai a 0%) / "Recolher plataforma" (vai a 100%). */
  abrir?: string
  recolher?: string
  /** Forma simples: etiqueta de estado sobre o modelo. */
  estadoInicio?: string
  /** Seguido da porcentagem: "Recolhimento · 40%". */
  estadoMeio?: string
  estadoFim?: string
  /** Forma com paradas: botões cujo destino depende da posição atual. */
  acoes?: AcaoAnimacao3D[]
  /** Forma com paradas: etiquetas nas paradas e nos trechos entre elas. */
  estados?: {
    /** Em ordem crescente de `em`. */
    pontos: { em: number; texto: string }[]
    /** Um a menos que `pontos`: o trecho i fica entre os pontos i e i + 1. */
    trechos: TrechoAnimacao3D[]
  }
}

export type AcaoAnimacao3D = {
  rotulo: string
  /**
   * Para onde o botão leva, conforme a posição atual: o primeiro destino cuja faixa
   * [de, ate] contém a posição vale. Fora de todas as faixas o botão fica desativado.
   */
  destinos: { de: number; ate: number; para: number }[]
}

export type TrechoAnimacao3D = {
  texto: string
  /**
   * Valor após o texto: "porcentagem" ("Recolhimento · 40%") ou uma medida proporcional
   * ao trecho ("Em trânsito · 60 cm"); `suave` segue a aceleração suave da animação.
   */
  valor?: "porcentagem" | { ate: number; unidade: string; suave?: boolean }
}

export type LinhaEquipamento = {
  nome: string
  subtitulo?: string
  descricao?: string
  imagem?: EquipamentoImagem
  itens?: TituloTexto[]
}

export type Equipamento = {
  slug: string
  nome: string
  /** Artigo usado nos textos: "a Alpha" (cadeira), "o Omega" (elevador). Padrão "a". */
  artigo?: "a" | "o"
  resumo: string
  /** Ex.: "Cadeira elevatória para escadas curvas". */
  categoria?: string
  /** Ex.: "Soluções em acessibilidade". */
  segmento?: string
  /** A primeira imagem é a capa (catálogo e compartilhamento). */
  imagens?: EquipamentoImagem[]
  apresentacao?: { titulo: string; paragrafos: string[] }
  linhas?: LinhaEquipamento[]
  motivos?: { titulo: string; paragrafos: string[] }[]
  funcoes?: string[]
  /** Rótulo e título da seção de funções (padrão "Funções" / "Todos os detalhes essenciais."). */
  funcoesRotulo?: string
  funcoesTitulo?: string
  especificacoes?: { rotulo: string; valor: string }[]
  /** Opções e acessórios disponíveis. */
  opcionais?: string[]
  trilhos?: {
    titulo: string
    texto: string
    fixacoes: string[]
    configuracoes: TituloTexto[]
  }
  versaoExterna?: { titulo: string; texto: string; itens: string[]; imagem?: EquipamentoImagem }
  /** PDF do livreto (versão comprimida). */
  livreto?: string
  /** Título da chamada final (padrão: "<O/A nome> sob medida para a sua escada."). */
  chamadaFinal?: string
  modelo3d?: Modelo3D
}

export type Diferencial = {
  numero: string
  titulo: string
  texto: string
}

export type Cliente = {
  nome: string
  imagem?: string
  projetoSlug?: string
}

export type Depoimento = {
  texto: string
  autor: string
  cargo: string
}

export type Projeto = {
  slug: string
  nome: string
  equipamentos: string
  servico: string
  cidade: string
  imagem?: string
  resumo: string
  problema: string
  diagnostico: string
  solucao: string
  resultado: string
  depoimento: Depoimento
}

export type MembroEquipe = {
  nome: string
  cargo: string
  imagem?: string
  legenda?: string
}

export type EquipeConteudo = {
  imagemColetiva?: string
  legendaColetiva?: string
  pessoas: MembroEquipe[]
}

export type CategoriaPost = {
  slug: string
  nome: string
}

export type Post = {
  slug: string
  categoria: string
  titulo: string
  resumo: string
  corpo: string[]
  imagem?: string
  destaque: boolean
}

export type Unidade = {
  id: string
  cidade: string
  endereco: string
  latitude: number
  longitude: number
}

export type RedeSocial = {
  nome: string
  href: string
}

export type Contato = {
  nome: string
  empresa: string
  telefone: string
  email: string
  cidade: string
  assunto: string
  mensagem: string
}

export type NavLink = {
  label: string
  href: string
  id?: string
}

export type Beneficio = {
  titulo: string
  texto: string
}

export type ModernizacaoConteudo = {
  beneficios: Beneficio[]
  antes?: string
  depois?: string
}

export type TecnologiaConteudo = {
  corpo: string
  itens: string[]
  imagemDesktop?: string
  imagemMobile?: string
}

export type ExperienciaConteudo = {
  palavras: string[]
  imagens: string[]
}

export type UniversoItem = {
  codigo: string
  titulo: string
  texto: string
  fato: string
}

export type UniversoConteudo = {
  itens: UniversoItem[]
}

export type CtaConteudo = {
  apoio: string
  whatsappTexto: string
}

export type ContatoConteudo = {
  sucesso: string
}

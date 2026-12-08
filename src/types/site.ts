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
  vistas: Vista3D[]
  /** Material do GLB que recebe as cores (estofado). */
  materialTingivel?: string
  rotuloCores?: string
  cores?: Cor3D[]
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
  especificacoes?: { rotulo: string; valor: string }[]
  trilhos?: {
    titulo: string
    texto: string
    fixacoes: string[]
    configuracoes: TituloTexto[]
  }
  versaoExterna?: { titulo: string; texto: string; itens: string[]; imagem?: EquipamentoImagem }
  /** PDF do livreto (versão comprimida). */
  livreto?: string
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

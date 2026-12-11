"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import type { ModelViewerElement } from "@google/model-viewer"
import { Minus, Pause, Play, Plus, RotateCcw, ScanLine } from "lucide-react"
import type { AcaoAnimacao3D, Animacao3D, Equipamento, Modelo3D, TrechoAnimacao3D } from "@/types/site"
import { cn } from "@/lib/utils"
import { comArtigo } from "@/lib/equipamentos"
import {
  DialogoRealidadeAumentada,
  urlRealidadeAumentada,
  type ModoDialogoRA,
} from "@/components/equipamentos/DialogoRealidadeAumentada"

type Estado = "aguardando" | "carregando" | "pronto" | "erro"

// Padrões do visualizador original do Alpha (cada modelo pode trocar em Modelo3D).
const RAIO_MINIMO = 0.78
const RAIO_MAXIMO = 4.4
const PROPORCAO = 0.78
const ZOOM_APROXIMAR = 0.86
const ZOOM_AFASTAR = 1.16

// Movimento (abrir/recolher), como nos visualizadores originais.
const TEMPO_PERCURSO_S = 2.4
const DURACAO_MINIMA_MS = 90
const PAUSA_CICLO_MS = 650
/** Folga para comparar porcentagens (posição "exatamente" numa parada). */
const TOLERANCIA = 0.001

type Estados = NonNullable<Animacao3D["estados"]>

/** Botões e etiquetas da animação; a forma simples vira dois botões (0% e 100%). */
function normalizarAnimacao(animacao: Animacao3D): { acoes: AcaoAnimacao3D[]; estados: Estados } {
  return {
    acoes: animacao.acoes ?? [
      { rotulo: animacao.abrir ?? "Abrir", destinos: [{ de: 0, ate: 1, para: 0 }] },
      { rotulo: animacao.recolher ?? "Recolher", destinos: [{ de: 0, ate: 1, para: 1 }] },
    ],
    estados: animacao.estados ?? {
      pontos: [
        { em: 0, texto: animacao.estadoInicio ?? animacao.inicio },
        { em: 1, texto: animacao.estadoFim ?? animacao.fim },
      ],
      trechos: [{ texto: animacao.estadoMeio ?? animacao.rotulo, valor: "porcentagem" }],
    },
  }
}

/** Destino do botão na posição atual, ou null se o botão não vale ali. */
function destinoDaAcao(acao: AcaoAnimacao3D, posicao: number) {
  const destino = acao.destinos.find(
    (item) => posicao >= item.de - TOLERANCIA && posicao <= item.ate + TOLERANCIA,
  )
  return destino ? destino.para : null
}

function suavizar(x: number) {
  return x * x * (3 - 2 * x)
}

function valorDoTrecho(trecho: TrechoAnimacao3D, local: number) {
  if (!trecho.valor) return ""
  if (trecho.valor === "porcentagem") return ` · ${Math.round(local * 100)}%`
  const fator = trecho.valor.suave ? suavizar(local) : local
  return ` · ${Math.round(fator * trecho.valor.ate)} ${trecho.valor.unidade}`
}

/** Etiqueta de estado: o texto da parada, ou do trecho em que a posição está. */
function descreverPosicao({ pontos, trechos }: Estados, posicao: number) {
  const ponto = pontos.find((item) => Math.abs(item.em - posicao) < TOLERANCIA)
  if (ponto) return ponto.texto
  let indice = 0
  while (indice < pontos.length - 2 && posicao > pontos[indice + 1].em) indice++
  const trecho = trechos[indice]
  if (!trecho) return ""
  const de = pontos[indice].em
  const ate = pontos[indice + 1]?.em ?? 1
  const local = Math.min(1, Math.max(0, (posicao - de) / (ate - de || 1)))
  return `${trecho.texto}${valorDoTrecho(trecho, local)}`
}

const botao =
  "inline-flex h-9 items-center justify-center gap-1.5 rounded-[2px] border border-ink/15 bg-white px-3 text-xs font-medium text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-50 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"

/**
 * Visualizador 3D do equipamento com <model-viewer>, com realidade aumentada.
 * A biblioteca (~1 MB, inclui three.js) só é baixada quando a seção se aproxima da tela.
 *
 * - Trilho: troca o GLB (`src` ↔ `srcTrilho`) e, se houver, o alvo da câmera.
 * - Movimento (`animacao`): a animação do GLB fica pausada e é posicionada pela
 *   porcentagem (0 = aberto, 1 = recolhido); os botões e o ciclo animam essa porcentagem.
 * - RA: no celular compatível abre a câmera (WebXR/Scene Viewer no Android, Quick Look no
 *   iPhone, com USDZ gerado da cena atual, inclusive cor e pose). No computador, mostra um
 *   QR Code que abre esta página no celular com ?ra=1.
 */
export function Visualizador3D({
  modelo,
  nome,
  artigo,
  slug,
  urlSite,
}: {
  modelo: Modelo3D
  nome: string
  artigo?: Equipamento["artigo"]
  slug: string
  /** Endereço público do site, usado no QR quando a página está em localhost. */
  urlSite: string
}) {
  const palco = useRef<HTMLDivElement>(null)
  const viewer = useRef<ModelViewerElement>(null)
  const [estado, setEstado] = useState<Estado>("aguardando")
  const [trilho, setTrilho] = useState(false)
  const [giro, setGiro] = useState(false)
  const [cor, setCor] = useState(modelo.cores?.[0]?.id)
  const nomeComArtigo = comArtigo({ nome, artigo })

  const raioMinimo = modelo.raioMinimo ?? RAIO_MINIMO
  const raioMaximo = modelo.raioMaximo ?? RAIO_MAXIMO
  const animacao = modelo.animacao
  const movimento = animacao ? normalizarAnimacao(animacao) : null
  const tempoPercursoMs = (animacao?.tempoPercurso ?? TEMPO_PERCURSO_S) * 1000

  // Cor atual para o listener de "load" (reaplicada quando o modelo é trocado).
  const corAtual = useRef(cor)

  // Movimento: porcentagem atual (ref para o loop, estado para a interface).
  const [progresso, setProgresso] = useState(animacao?.inicial ?? 0)
  const progressoAtual = useRef(animacao?.inicial ?? 0)
  const [ciclo, setCiclo] = useState(false)
  const cicloAtivo = useRef(false)
  const quadro = useRef<number | null>(null)
  const esperaCiclo = useRef<number | null>(null)

  // Realidade aumentada
  const [dialogo, setDialogo] = useState<{ aberto: boolean; modo: ModoDialogoRA; url: string }>({
    aberto: false,
    modo: "qr",
    url: "",
  })
  const [erroRA, setErroRA] = useState(false)
  /** Visitante chegou pelo QR (?ra=1): destaca o botão de RA. */
  const [vindoDoQr, setVindoDoQr] = useState(false)

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("ra") !== "1") return
    // Espera o layout (imagens acima) assentar antes de rolar até o visualizador.
    const espera = window.setTimeout(() => {
      setVindoDoQr(true)
      palco.current?.scrollIntoView({ block: "center" })
    }, 300)
    return () => window.clearTimeout(espera)
  }, [])

  // Carrega o web component só quando o palco está perto de aparecer.
  useEffect(() => {
    const alvo = palco.current
    if (!alvo) return
    let cancelado = false
    const observador = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((entrada) => entrada.isIntersecting)) return
        observador.disconnect()
        setEstado("carregando")
        import("@google/model-viewer").catch(() => {
          if (!cancelado) setEstado("erro")
        })
      },
      { rootMargin: "400px 0px" },
    )
    observador.observe(alvo)
    return () => {
      cancelado = true
      observador.disconnect()
    }
  }, [])

  /** Compensa telas estreitas (celular em pé), como os visualizadores originais. */
  const fatorTela = useCallback(
    (comTrilho: boolean) => {
      const caixa = viewer.current?.getBoundingClientRect()
      if (!caixa || !caixa.height) return 1
      const proporcao = comTrilho
        ? (modelo.proporcaoTrilho ?? modelo.proporcao ?? PROPORCAO)
        : (modelo.proporcao ?? PROPORCAO)
      return Math.max(1, proporcao / (caixa.width / caixa.height))
    },
    [modelo.proporcao, modelo.proporcaoTrilho],
  )

  const raioBase = useCallback(
    (comTrilho: boolean) =>
      (comTrilho ? (modelo.raioTrilho ?? modelo.raio) : modelo.raio) * fatorTela(comTrilho),
    [modelo.raio, modelo.raioTrilho, fatorTela],
  )

  const alvoCamera = useCallback(
    (comTrilho: boolean) => (comTrilho ? (modelo.alvoTrilho ?? modelo.alvo) : modelo.alvo),
    [modelo.alvo, modelo.alvoTrilho],
  )

  const aplicarCor = useCallback(
    (id: string | undefined) => {
      const mv = viewer.current
      const hex = modelo.cores?.find((item) => item.id === id)?.hex
      if (!mv?.model || !modelo.materialTingivel || !hex) return
      mv.model
        .getMaterialByName(modelo.materialTingivel)
        ?.pbrMetallicRoughness.setBaseColorFactor(hex)
    },
    [modelo.cores, modelo.materialTingivel],
  )

  /** Posiciona a animação do GLB na porcentagem dada (0 = início, 1 = fim). */
  const aplicarPose = useCallback(
    (valor: number) => {
      const mv = viewer.current
      if (!mv || !animacao || !mv.loaded) return
      // Fica um pouco antes do fim exato para o three.js não voltar ao primeiro quadro.
      mv.currentTime = Math.min(valor * animacao.duracao, animacao.duracao - 0.0001)
    },
    [animacao],
  )

  const definirProgresso = useCallback(
    (valor: number) => {
      const limitado = Math.min(1, Math.max(0, valor))
      progressoAtual.current = limitado
      setProgresso(limitado)
      aplicarPose(limitado)
    },
    [aplicarPose],
  )

  const pararMovimento = useCallback(() => {
    if (quadro.current !== null) cancelAnimationFrame(quadro.current)
    if (esperaCiclo.current !== null) window.clearTimeout(esperaCiclo.current)
    quadro.current = null
    esperaCiclo.current = null
  }, [])

  /** Anima a porcentagem até `alvo`; no ciclo, volta sozinho após uma pausa. */
  const moverPara = useCallback(
    function mover(alvo: number) {
      pararMovimento()
      const inicio = progressoAtual.current
      const duracao = Math.max(DURACAO_MINIMA_MS, tempoPercursoMs * Math.abs(alvo - inicio))
      const comeco = performance.now()
      const passo = (agora: number) => {
        const t = Math.min(1, Math.max(0, (agora - comeco) / duracao))
        definirProgresso(inicio + (alvo - inicio) * t)
        if (t < 1) {
          quadro.current = requestAnimationFrame(passo)
          return
        }
        quadro.current = null
        if (cicloAtivo.current) {
          esperaCiclo.current = window.setTimeout(
            () => mover(alvo > 0.5 ? 0 : 1),
            PAUSA_CICLO_MS,
          )
        }
      }
      quadro.current = requestAnimationFrame(passo)
    },
    [definirProgresso, pararMovimento, tempoPercursoMs],
  )

  function encerrarCiclo() {
    cicloAtivo.current = false
    setCiclo(false)
    pararMovimento()
  }

  function alternarCiclo() {
    if (cicloAtivo.current) {
      encerrarCiclo()
      return
    }
    cicloAtivo.current = true
    setCiclo(true)
    moverPara(progressoAtual.current > 0.5 ? 0 : 1)
  }

  // Cancela o movimento ao sair da página.
  useEffect(() => pararMovimento, [pararMovimento])

  // Posição-objetivo da câmera definida pelos botões. A câmera leva alguns quadros
  // para chegar lá; sem isso, cliques seguidos (zoom, vista, trilho) leriam a posição
  // ainda em transição e não se somariam. Some quando o usuário arrasta a câmera.
  const objetivo = useRef<{ angulos: string; raio: number } | null>(null)

  const orbitaAtual = useCallback(() => {
    if (objetivo.current) return objetivo.current
    const orbita = viewer.current?.getCameraOrbit()
    if (!orbita) return null
    return { angulos: `${orbita.theta}rad ${orbita.phi}rad`, raio: orbita.radius }
  }, [])

  const posicionar = useCallback(
    (angulos: string, raio: number) => {
      const mv = viewer.current
      if (!mv) return
      const limitado = Math.min(raioMaximo, Math.max(raioMinimo, raio))
      objetivo.current = { angulos, raio: limitado }
      mv.cameraOrbit = `${angulos} ${limitado.toFixed(3)}m`
    },
    [raioMinimo, raioMaximo],
  )

  // Eventos do <model-viewer>: fim do carregamento (inclusive na troca de modelo) e erro.
  useEffect(() => {
    const mv = viewer.current
    if (!mv) return
    let primeiraCarga = true
    function aoCarregar() {
      setEstado("pronto")
      aplicarCor(corAtual.current)
      if (animacao && viewer.current) {
        // Cria a ação da animação e a deixa parada na porcentagem atual.
        viewer.current.play()
        viewer.current.pause()
        aplicarPose(progressoAtual.current)
      }
      if (primeiraCarga) {
        primeiraCarga = false
        posicionar(modelo.orbitaPadrao, raioBase(false))
        viewer.current?.jumpCameraToGoal()
      }
    }
    function aoFalhar() {
      setEstado("erro")
    }
    function aoMoverCamera(evento: Event) {
      const origem = (evento as CustomEvent<{ source?: string }>).detail?.source
      if (origem === "user-interaction") objetivo.current = null
    }
    function aoMudarRA(evento: Event) {
      const status = (evento as CustomEvent<{ status?: string }>).detail?.status
      if (status === "session-started") setErroRA(false)
      if (status === "failed") setErroRA(true)
    }
    mv.addEventListener("load", aoCarregar)
    mv.addEventListener("error", aoFalhar)
    mv.addEventListener("camera-change", aoMoverCamera)
    mv.addEventListener("ar-status", aoMudarRA)
    return () => {
      mv.removeEventListener("load", aoCarregar)
      mv.removeEventListener("error", aoFalhar)
      mv.removeEventListener("camera-change", aoMoverCamera)
      mv.removeEventListener("ar-status", aoMudarRA)
    }
  }, [aplicarCor, aplicarPose, animacao, posicionar, raioBase, modelo.orbitaPadrao])

  function zoom(multiplicador: number) {
    const orbita = orbitaAtual()
    if (orbita) posicionar(orbita.angulos, orbita.raio * multiplicador)
  }

  function irParaVista(angulos: string) {
    const orbita = orbitaAtual()
    if (!orbita) return
    // Com o giro automático, o modelo é que gira: zera para a vista ficar correta.
    viewer.current?.resetTurntableRotation(0)
    posicionar(angulos, orbita.raio)
  }

  function restaurar() {
    const mv = viewer.current
    if (!mv) return
    mv.resetTurntableRotation(0)
    mv.cameraTarget = alvoCamera(trilho)
    posicionar(modelo.orbitaPadrao, raioBase(trilho))
  }

  function alternarTrilho() {
    const proximo = !trilho
    setTrilho(proximo)
    setEstado("carregando")
    const mv = viewer.current
    if (mv) mv.cameraTarget = alvoCamera(proximo)
    const orbita = orbitaAtual()
    if (orbita) posicionar(orbita.angulos, raioBase(proximo))
  }

  async function abrirRA() {
    const mv = viewer.current
    if (!mv) return
    // Com o giro automático ligado, o equipamento apareceria torto no ambiente.
    mv.resetTurntableRotation(0)
    if (mv.canActivateAR) {
      setErroRA(false)
      try {
        await mv.activateAR()
      } catch {
        setErroRA(true)
      }
      return
    }
    const celular = window.matchMedia("(pointer: coarse)").matches
    setDialogo({
      aberto: true,
      modo: celular ? "sem-suporte" : "qr",
      url: urlRealidadeAumentada(slug, urlSite),
    })
  }

  function escolherCor(id: string) {
    setCor(id)
    corAtual.current = id
    aplicarCor(id)
  }

  const src = trilho && modelo.srcTrilho ? modelo.srcTrilho : modelo.src
  const desabilitado = estado !== "pronto"
  const rotulosTrilho = modelo.rotulosTrilho ?? { mostrar: "Mostrar trilho", ocultar: "Ocultar trilho" }
  const porcentagem = Math.round(progresso * 100)
  const descricaoEstado = movimento ? descreverPosicao(movimento.estados, progresso) : ""

  return (
    <div>
      <div
        ref={palco}
        className="relative overflow-hidden border border-ink/10 bg-[radial-gradient(ellipse_at_48%_38%,#ffffff_0,#eef0f2_65%,#dde1e5_100%)]"
      >
        <model-viewer
          ref={viewer}
          src={src}
          alt={`Modelo 3D interativo do equipamento ${nome}. Use as setas para girar e as teclas mais e menos para o zoom.`}
          loading="eager"
          camera-controls
          disable-tap
          disable-pan
          touch-action="pan-y"
          interaction-prompt="none"
          camera-target={modelo.alvo}
          camera-orbit={`${modelo.orbitaPadrao} ${modelo.raio}m`}
          field-of-view="39deg"
          min-field-of-view="39deg"
          max-field-of-view="39deg"
          min-camera-orbit={`auto 7deg ${raioMinimo}m`}
          max-camera-orbit={`auto 120deg ${raioMaximo}m`}
          animation-name={animacao?.nome}
          auto-rotate={giro}
          auto-rotate-delay={0}
          rotation-per-second="22deg"
          shadow-intensity={1}
          shadow-softness={0.8}
          environment-image="neutral"
          exposure={1}
          className="block h-[clamp(380px,65vh,640px)] w-full outline-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink"
          style={{ backgroundColor: "transparent" }}
          ar
          ar-modes="webxr scene-viewer quick-look"
          ar-scale="fixed"
          ar-placement="floor"
          onKeyDown={(event) => {
            if (event.key === "+" || event.key === "=") {
              event.preventDefault()
              zoom(ZOOM_APROXIMAR)
            }
            if (event.key === "-") {
              event.preventDefault()
              zoom(ZOOM_AFASTAR)
            }
          }}
        >
          {/* Esconde o botão padrão: o do site abaixo também atende o computador (QR). */}
          <span slot="ar-button" hidden />
        </model-viewer>

        {estado !== "pronto" ? (
          <div
            role="status"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4 py-3 text-sm text-ink shadow-sm"
          >
            {estado === "erro"
              ? "Não foi possível carregar o modelo 3D."
              : "Carregando modelo 3D…"}
          </div>
        ) : null}

        <div className="absolute top-3 right-3 left-3 flex gap-1.5 overflow-x-auto [scrollbar-width:none] sm:left-auto sm:flex-wrap sm:justify-end [&>button]:shrink-0">
          {modelo.vistas.map((vista) => (
            <button
              key={vista.id}
              type="button"
              className={botao}
              disabled={desabilitado}
              onClick={() => irParaVista(vista.orbita)}
            >
              {vista.rotulo}
            </button>
          ))}
          <button type="button" className={botao} disabled={desabilitado} onClick={restaurar}>
            <RotateCcw aria-hidden className="size-3.5" />
            Restaurar
          </button>
        </div>

        {animacao && estado === "pronto" ? (
          <p
            aria-live="polite"
            className="pointer-events-none absolute top-15 left-3 bg-white/90 px-3 py-1.5 text-xs font-medium text-ink tabular-nums min-[900px]:top-3"
          >
            {descricaoEstado}
          </p>
        ) : null}

        <p className="pointer-events-none absolute bottom-3 left-3 hidden bg-white/80 px-3 py-2 text-xs text-quiet sm:block">
          Arraste para girar · Scroll ou pinça para ampliar
        </p>

        <button
          type="button"
          disabled={desabilitado}
          onClick={abrirRA}
          className={cn(
            "absolute bottom-3 left-1/2 inline-flex h-11 -translate-x-1/2 items-center gap-2 rounded-[2px] bg-ink px-4 text-sm font-medium whitespace-nowrap text-white shadow-md transition-colors hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-60 sm:right-3 sm:left-auto sm:translate-x-0",
            vindoDoQr && !desabilitado && "ring-4 ring-gold/70 motion-safe:animate-pulse",
          )}
        >
          <ScanLine aria-hidden className="size-4" />
          Ver no seu ambiente
        </button>
      </div>

      {vindoDoQr ? (
        <p role="status" className="mt-3 border-l-2 border-gold bg-mist px-4 py-3 text-sm text-ink">
          Tudo pronto: toque em <strong className="font-medium">Ver no seu ambiente</strong> para
          posicionar {nomeComArtigo} no seu espaço.
        </p>
      ) : null}

      {erroRA ? (
        <p role="alert" className="mt-3 border-l-2 border-destructive bg-mist px-4 py-3 text-sm text-ink">
          Não foi possível abrir a realidade aumentada neste aparelho. Você pode continuar explorando
          o modelo em 3D.
        </p>
      ) : null}

      {animacao && movimento ? (
        <div className="mt-4 border border-ink/10 bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs tracking-[0.14em] text-quiet uppercase">{animacao.rotulo}</span>
            <div className="flex flex-wrap gap-1.5">
              {movimento.acoes.map((acao) => {
                const destino = destinoDaAcao(acao, progresso)
                return (
                  <button
                    key={acao.rotulo}
                    type="button"
                    className={botao}
                    aria-pressed={destino !== null && Math.abs(destino - progresso) < TOLERANCIA}
                    disabled={desabilitado || destino === null}
                    onClick={() => {
                      const alvo = destinoDaAcao(acao, progressoAtual.current)
                      if (alvo === null) return
                      encerrarCiclo()
                      moverPara(alvo)
                    }}
                  >
                    {acao.rotulo}
                  </button>
                )
              })}
              <button type="button" className={botao} disabled={desabilitado} onClick={alternarCiclo}>
                {ciclo ? (
                  <Pause aria-hidden className="size-3.5" />
                ) : (
                  <Play aria-hidden className="size-3.5" />
                )}
                {ciclo ? "Parar ciclo" : "Demonstrar ciclo"}
              </button>
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={porcentagem}
            disabled={desabilitado}
            aria-label={`${animacao.rotulo}: de ${animacao.inicio.toLowerCase()} a ${animacao.fim.toLowerCase()}`}
            aria-valuetext={descricaoEstado}
            onChange={(event) => {
              encerrarCiclo()
              definirProgresso(Number(event.target.value) / 100)
            }}
            className="mt-4 h-2 w-full cursor-pointer accent-ink disabled:cursor-default disabled:opacity-50"
          />
          <div className="mt-1.5 flex justify-between text-xs text-quiet">
            <span>{animacao.inicio}</span>
            <span>{animacao.fim}</span>
          </div>
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        {modelo.cores?.length ? (
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={modelo.rotuloCores}>
            {modelo.rotuloCores ? (
              <span className="mr-1 text-xs tracking-[0.14em] text-quiet uppercase">
                {modelo.rotuloCores}
              </span>
            ) : null}
            {modelo.cores.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-label={item.rotulo}
                title={item.rotulo}
                aria-pressed={cor === item.id}
                disabled={desabilitado}
                onClick={() => escolherCor(item.id)}
                className={cn(
                  "size-8 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(26,28,31,0.2)] transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-50",
                  cor === item.id && "shadow-[0_0_0_2px_#1a1c1f]",
                )}
                style={{ backgroundColor: item.hex }}
              />
            ))}
          </div>
        ) : null}

        <div className="flex flex-wrap items-center gap-1.5">
          {modelo.srcTrilho ? (
            <button
              type="button"
              className={botao}
              aria-pressed={trilho}
              disabled={desabilitado}
              onClick={alternarTrilho}
            >
              {trilho ? rotulosTrilho.ocultar : rotulosTrilho.mostrar}
            </button>
          ) : null}
          <button
            type="button"
            className={botao}
            aria-pressed={giro}
            disabled={desabilitado}
            onClick={() => setGiro((valor) => !valor)}
          >
            Giro automático
          </button>
          <button
            type="button"
            className={cn(botao, "w-9 px-0")}
            aria-label="Diminuir zoom"
            disabled={desabilitado}
            onClick={() => zoom(ZOOM_AFASTAR)}
          >
            <Minus aria-hidden className="size-4" />
          </button>
          <button
            type="button"
            className={cn(botao, "w-9 px-0")}
            aria-label="Aumentar zoom"
            disabled={desabilitado}
            onClick={() => zoom(ZOOM_APROXIMAR)}
          >
            <Plus aria-hidden className="size-4" />
          </button>
        </div>
      </div>

      <p className="mt-4 text-xs leading-5 text-quiet">
        Modelo 3D ilustrativo. Cores e detalhes podem variar conforme o modelo escolhido.
      </p>

      <DialogoRealidadeAumentada
        aberto={dialogo.aberto}
        aoMudar={(aberto) => setDialogo((atual) => ({ ...atual, aberto }))}
        modo={dialogo.modo}
        nomeComArtigo={nomeComArtigo}
        url={dialogo.url}
      />
    </div>
  )
}

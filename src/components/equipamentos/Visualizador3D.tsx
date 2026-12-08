"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import type { ModelViewerElement } from "@google/model-viewer"
import { Minus, Plus, RotateCcw, ScanLine } from "lucide-react"
import type { Modelo3D } from "@/types/site"
import { cn } from "@/lib/utils"
import {
  DialogoRealidadeAumentada,
  urlRealidadeAumentada,
  type ModoDialogoRA,
} from "@/components/equipamentos/DialogoRealidadeAumentada"

type Estado = "aguardando" | "carregando" | "pronto" | "erro"

// Limites e passos de zoom do visualizador original.
const RAIO_MINIMO = 0.78
const RAIO_MAXIMO = 4.4
const ZOOM_APROXIMAR = 0.86
const ZOOM_AFASTAR = 1.16

const botao =
  "inline-flex h-9 items-center justify-center gap-1.5 rounded-[2px] border border-ink/15 bg-white px-3 text-xs font-medium text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-50 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"

/**
 * Visualizador 3D do equipamento com <model-viewer>, com realidade aumentada.
 * A biblioteca (~1 MB, inclui three.js) só é baixada quando a seção se aproxima da tela.
 *
 * RA: no celular compatível abre a câmera (WebXR/Scene Viewer no Android, Quick Look no
 * iPhone, com USDZ gerado da cena atual). No computador, mostra um QR Code que abre esta
 * página no celular com ?ra=1.
 */
export function Visualizador3D({
  modelo,
  nome,
  slug,
  urlSite,
}: {
  modelo: Modelo3D
  nome: string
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

  // Cor atual para o listener de "load" (reaplicada quando o modelo é trocado).
  const corAtual = useRef(cor)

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

  /** Compensa telas estreitas (celular em pé), como o visualizador original. */
  const fatorTela = useCallback(() => {
    const caixa = viewer.current?.getBoundingClientRect()
    if (!caixa || !caixa.height) return 1
    return Math.max(1, 0.78 / (caixa.width / caixa.height))
  }, [])

  const raioBase = useCallback(
    (comTrilho: boolean) =>
      (comTrilho ? (modelo.raioTrilho ?? modelo.raio) : modelo.raio) * fatorTela(),
    [modelo.raio, modelo.raioTrilho, fatorTela],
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

  const posicionar = useCallback((angulos: string, raio: number) => {
    const mv = viewer.current
    if (!mv) return
    const limitado = Math.min(RAIO_MAXIMO, Math.max(RAIO_MINIMO, raio))
    objetivo.current = { angulos, raio: limitado }
    mv.cameraOrbit = `${angulos} ${limitado.toFixed(3)}m`
  }, [])

  // Eventos do <model-viewer>: fim do carregamento (inclusive na troca de modelo) e erro.
  useEffect(() => {
    const mv = viewer.current
    if (!mv) return
    let primeiraCarga = true
    function aoCarregar() {
      setEstado("pronto")
      aplicarCor(corAtual.current)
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
  }, [aplicarCor, posicionar, raioBase, modelo.orbitaPadrao])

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
    viewer.current?.resetTurntableRotation(0)
    posicionar(modelo.orbitaPadrao, raioBase(trilho))
  }

  function alternarTrilho() {
    const proximo = !trilho
    setTrilho(proximo)
    setEstado("carregando")
    const orbita = orbitaAtual()
    if (orbita) posicionar(orbita.angulos, raioBase(proximo))
  }

  async function abrirRA() {
    const mv = viewer.current
    if (!mv) return
    // Com o giro automático ligado, a cadeira apareceria torta no ambiente.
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
          min-camera-orbit={`auto 7deg ${RAIO_MINIMO}m`}
          max-camera-orbit={`auto 120deg ${RAIO_MAXIMO}m`}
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
          posicionar a {nome} no seu espaço.
        </p>
      ) : null}

      {erroRA ? (
        <p role="alert" className="mt-3 border-l-2 border-destructive bg-mist px-4 py-3 text-sm text-ink">
          Não foi possível abrir a realidade aumentada neste aparelho. Você pode continuar explorando
          o modelo em 3D.
        </p>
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
              {trilho ? "Ocultar trilho" : "Mostrar trilho"}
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
        nome={nome}
        url={dialogo.url}
      />
    </div>
  )
}

import type { ModelViewerElement } from "@google/model-viewer"
import type { DetailedHTMLProps, HTMLAttributes } from "react"

// <model-viewer> é um web component registrado no cliente (import("@google/model-viewer")).
// Atributos usados pelo site; a lista completa está em https://modelviewer.dev/docs/
type AtributosModelViewer = {
  src?: string
  alt?: string
  poster?: string
  loading?: "auto" | "lazy" | "eager"
  reveal?: "auto" | "manual"
  "camera-controls"?: boolean
  "camera-orbit"?: string
  "camera-target"?: string
  "field-of-view"?: string
  "min-field-of-view"?: string
  "max-field-of-view"?: string
  "min-camera-orbit"?: string
  "max-camera-orbit"?: string
  "interpolation-decay"?: number | string
  "interaction-prompt"?: "auto" | "none"
  "touch-action"?: "pan-y" | "pan-x" | "none"
  "disable-tap"?: boolean
  "disable-pan"?: boolean
  "animation-name"?: string
  autoplay?: boolean
  "auto-rotate"?: boolean
  "auto-rotate-delay"?: number | string
  "rotation-per-second"?: string
  "shadow-intensity"?: number | string
  "shadow-softness"?: number | string
  "environment-image"?: string
  exposure?: number | string
  ar?: boolean
  "ar-modes"?: string
  "ar-scale"?: "auto" | "fixed"
  "ar-placement"?: "floor" | "wall"
  "ios-src"?: string
  "xr-environment"?: boolean
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": DetailedHTMLProps<HTMLAttributes<ModelViewerElement>, ModelViewerElement> &
        AtributosModelViewer
    }
  }
}

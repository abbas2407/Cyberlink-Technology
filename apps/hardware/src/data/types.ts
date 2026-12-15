export type ArtKind =
  | 'ram'
  | 'drive'
  | 'switch'
  | 'raid'
  | 'psu'
  | 'nic'
  | 'optic'
  | 'laptop'
  | 'cable'
  | 'server'
  | 'cpu'
  | 'fan'

export interface Hotspot {
  id: ComponentId
  label: string
  function: string
  chips: string[]
  /** position on the stage, in % */
  x: number
  y: number
}

export type ComponentId = 'memory' | 'drives' | 'raid' | 'psu' | 'nic'

export interface PopularPart {
  name: string
  /** Real part number only when well known. Otherwise "On request". */
  partNumber: string
  keySpecs: string[]
}

export interface HardwareComponent {
  id: ComponentId
  name: string
  /** Value used to pre-fill the quote form's component type. */
  categoryValue: string
  description: string
  features: string[]
  specs: Record<string, string>
  compatibleBrands: string[]
  popularParts: PopularPart[]
  /** Optional photo in public/images. Falls back to an illustration. */
  image?: string
  art: ArtKind
}

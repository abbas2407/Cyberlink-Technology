export const CATEGORY_OPTIONS = [
  'Server Memory (RAM)',
  'Hard Drives and SSDs',
  'RAID Controllers',
  'Power Supplies',
  'Network Cards',
  'Optics and Cabling',
  'Processors and Motherboards',
  'Laptops and Desktops',
  'Other',
] as const

export type CategoryOption = (typeof CATEGORY_OPTIONS)[number]

export const CONDITIONS = ['New', 'Refurbished', 'Either'] as const
export const CONTACT_METHODS = ['WhatsApp', 'Phone', 'Email'] as const

/** Footer links: label shown, category pre-filled in the quote form. */
export const FOOTER_CATEGORIES: { label: string; category: CategoryOption }[] = [
  { label: 'Server Memory', category: 'Server Memory (RAM)' },
  { label: 'Drives and Storage', category: 'Hard Drives and SSDs' },
  { label: 'Networking', category: 'Network Cards' },
  { label: 'Optics and Cabling', category: 'Optics and Cabling' },
  { label: 'Power and Cooling', category: 'Power Supplies' },
]

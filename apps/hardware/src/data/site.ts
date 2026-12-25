import type { Hotspot } from './types'

export const WHATSAPP_NUMBER = '919391440440'
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`
export const PHONE = '+91 93914 40440'
export const PHONE_ALT = '+91 93964 40440'
export const EMAILS = ['ali@serverparts.in', 'sales@cyberlinktechno.com']
export const QUOTE_EMAIL = 'sales@cyberlinktechno.com'
export const ADDRESS = '411 4th Floor, Panchasheela Towers, Park Ln, Kalasiguda, Secunderabad, Telangana 500003'

/** Teardown stage hotspots. Positions are % of the stage image. */
export const hotspots: Hotspot[] = [
  {
    id: 'memory', label: 'Memory', x: 67, y: 32,
    function: 'Corrects memory errors on the fly so servers keep running.',
    chips: ['DDR3 · DDR4 · DDR5', '8GB to 64GB', 'RDIMM and LRDIMM'],
  },
  {
    id: 'drives', label: 'Drives', x: 21, y: 35,
    function: 'Stores and serves your data.',
    chips: ['SAS and SATA HDD', 'SSD', 'NVMe'],
  },
  {
    id: 'raid', label: 'RAID controller', x: 41, y: 72,
    function: 'Protects your data across multiple drives.',
    chips: ['RAID 0/1/5/6/10', 'Cache options', 'HPE · Dell'],
  },
  {
    id: 'psu', label: 'Power supply', x: 86, y: 72,
    function: 'Powers the server. Redundant pairs prevent downtime.',
    chips: ['Hot-plug', 'Redundant', 'Multiple wattages'],
  },
  {
    id: 'nic', label: 'Network card', x: 64, y: 77.5,
    function: 'Connects the server to your network.',
    chips: ['1G · 10G · 25G', 'SFP+ and RJ45', 'Dual and quad port'],
  },
]

export const navLinks = [
  { label: 'Home', id: 'hero' },
  { label: 'Components', id: 'components' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
] as const

export type SectionId = (typeof navLinks)[number]['id']

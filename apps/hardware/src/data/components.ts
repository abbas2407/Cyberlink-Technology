import type { ComponentId, HardwareComponent } from './types'

// SAMPLE CONTENT. Verify every spec and part before launch (see README).
// Part numbers: only well-known real ones are filled in. Everything else is "On request".
export const components: HardwareComponent[] = [
  {
    id: 'memory',
    name: 'Memory',
    categoryValue: 'Server Memory (RAM)',
    art: 'ram',
    image: '/images/cat-memory.png',
    description:
      'ECC server memory that detects and corrects single-bit errors on the fly, so servers stay up under load. We supply RDIMM and LRDIMM modules across DDR3, DDR4 and DDR5.',
    features: [
      'ECC error correction for 24/7 workloads',
      'DDR3, DDR4 and DDR5 generations',
      '8GB to 64GB per module',
      'RDIMM and LRDIMM options',
      'Matched to your server model on request',
    ],
    specs: {
      Type: 'DDR3 / DDR4 / DDR5',
      Capacity: '8GB to 64GB',
      'Module type': 'RDIMM, LRDIMM',
      'Error correction': 'ECC',
      Voltage: '1.2V (DDR4), 1.5V / 1.35V (DDR3)',
    },
    compatibleBrands: ['HPE', 'Dell', 'Lenovo', 'Supermicro', 'Cisco'],
    popularParts: [
      { name: 'HPE 32GB DDR4-2933 ECC RDIMM', partNumber: 'P00924-B21', keySpecs: ['32GB', 'DDR4-2933'] },
      { name: 'Dell 16GB DDR4-2666 ECC RDIMM', partNumber: 'On request', keySpecs: ['16GB', 'DDR4-2666'] },
      { name: '64GB DDR4 ECC LRDIMM', partNumber: 'On request', keySpecs: ['64GB', 'LRDIMM'] },
    ],
  },
  {
    id: 'drives',
    name: 'Drives',
    categoryValue: 'Hard Drives and SSDs',
    art: 'drive',
    image: '/images/cat-drives.png',
    description:
      'Enterprise hard drives and solid-state storage for rack servers and storage arrays. SAS and SATA HDDs for capacity, SSDs and NVMe for speed.',
    features: [
      'SAS and SATA hard drives',
      'Enterprise SSDs for mixed workloads',
      'NVMe U.2 for high-throughput servers',
      '2.5" and 3.5" form factors',
      'Tested before dispatch',
    ],
    specs: {
      Interfaces: 'SAS, SATA, NVMe',
      'Form factor': '2.5", 3.5", U.2',
      'HDD speeds': '7.2K, 10K, 15K RPM',
      Capacity: '300GB to 16TB',
    },
    compatibleBrands: ['HPE', 'Dell', 'Lenovo', 'Supermicro', 'NetApp'],
    popularParts: [
      { name: 'Samsung 1.92TB NVMe U.2 Enterprise SSD', partNumber: 'MZQL21T9HCJR-00A07', keySpecs: ['1.92TB', 'NVMe U.2'] },
      { name: 'Dell 600GB 10K SAS 2.5" HDD', partNumber: 'On request', keySpecs: ['600GB', '10K RPM'] },
      { name: 'HPE 2TB 7.2K SATA LFF HDD', partNumber: 'On request', keySpecs: ['2TB', '7.2K RPM'] },
    ],
  },
  {
    id: 'raid',
    name: 'RAID controller',
    categoryValue: 'RAID Controllers',
    art: 'raid',
    image: '/images/product-raid.png',
    description:
      'Hardware RAID controllers that spread data across drives to protect against disk failure, with optional cache and battery or flash backup.',
    features: [
      'RAID 0, 1, 5, 6 and 10',
      'Cache options with write protection',
      '12Gb/s SAS and 6Gb/s SATA support',
      'Internal and external port variants',
      'Firmware matched to your server',
    ],
    specs: {
      'RAID levels': '0 / 1 / 5 / 6 / 10',
      Cache: 'Up to 2GB, model dependent',
      'Host interface': 'PCIe 3.0',
      'Drive interfaces': 'SAS, SATA',
    },
    compatibleBrands: ['HPE', 'Dell', 'Broadcom (LSI)', 'Lenovo', 'Supermicro'],
    popularParts: [
      { name: 'HPE Smart Array controller, 2GB cache', partNumber: 'On request', keySpecs: ['2GB cache', '12Gb/s'] },
      { name: 'Dell PERC H730P', partNumber: 'On request', keySpecs: ['2GB cache', 'RAID 0 to 60'] },
      { name: 'LSI MegaRAID 9361-8i', partNumber: '9361-8i', keySpecs: ['8 ports', '12Gb/s'] },
    ],
  },
  {
    id: 'psu',
    name: 'Power supply',
    categoryValue: 'Power Supplies',
    art: 'psu',
    image: '/images/cat-power.png',
    description:
      'Hot-plug server power supplies, usually fitted as redundant pairs so a single failure never takes the server down. Multiple wattages for different configurations.',
    features: [
      'Hot-plug, swap without shutdown',
      'Redundant pair support',
      'Platinum and Titanium efficiency models',
      'Multiple wattage options',
      'Exact model match for your chassis',
    ],
    specs: {
      Type: 'Hot-plug, redundant',
      Wattage: '460W to 1600W',
      Efficiency: '80 Plus Platinum / Titanium',
      Input: '100 to 240V AC',
    },
    compatibleBrands: ['HPE', 'Dell', 'Lenovo', 'Supermicro', 'Cisco'],
    popularParts: [
      { name: 'Dell 750W hot-plug power supply', partNumber: 'On request', keySpecs: ['750W', 'Hot-plug'] },
      { name: 'HPE 800W Flex Slot Platinum power supply', partNumber: 'On request', keySpecs: ['800W', 'Platinum'] },
      { name: 'HPE 1200W hot-plug power supply', partNumber: 'On request', keySpecs: ['1200W', 'Hot-plug'] },
    ],
  },
  {
    id: 'nic',
    name: 'Network card',
    categoryValue: 'Network Cards',
    art: 'nic',
    image: '/images/cat-networking.png',
    description:
      'Network adapters that connect servers to the network, from standard gigabit to 25G fibre. Dual and quad-port cards with SFP+ or RJ45 connectors.',
    features: [
      '1G, 10G and 25G speeds',
      'SFP+ and RJ45 connectors',
      'Dual and quad-port options',
      'Low-profile and full-height brackets',
      'Optics and cables available together',
    ],
    specs: {
      Speeds: '1GbE / 10GbE / 25GbE',
      Connectors: 'SFP+, SFP28, RJ45',
      Ports: '2 or 4',
      'Host interface': 'PCIe 2.0 / 3.0',
    },
    compatibleBrands: ['Intel', 'Broadcom', 'Mellanox', 'HPE', 'Dell'],
    popularParts: [
      { name: 'Intel X520-DA2 10GbE dual-port SFP+', partNumber: 'X520-DA2', keySpecs: ['10GbE', '2 x SFP+'] },
      { name: 'Broadcom quad-port 1GbE adapter', partNumber: 'On request', keySpecs: ['1GbE', '4 x RJ45'] },
      { name: 'Mellanox ConnectX-4 Lx 25GbE', partNumber: 'On request', keySpecs: ['25GbE', '2 x SFP28'] },
    ],
  },
]

export const componentById = (id: ComponentId) => components.find((c) => c.id === id)!

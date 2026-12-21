// All Software section content lives here.

export type FeatureIcon =
  | 'shield' | 'navigation' | 'clipboard' | 'mapPin' | 'receipt' | 'smartphone'
  | 'users' | 'barChart' | 'fileBadge' | 'database' | 'bot' | 'mail' | 'inbox' | 'flame' | 'layers';

export type ProductId = 'fieldprime' | 'hotelwifi' | 'cyberlinkhr' | 'agentpro';

export interface SoftwareProduct {
  id: ProductId;
  name: string;
  tagline: string;
  description: string;
  features: { icon: FeatureIcon; text: string }[];
  builtFor: string;
  stack: string[];
  /** Live product URL. Use '#' if there is none yet. */
  href: string;
  /** Built-in showcase page. */
  showcasePath: string;
  /** Drop this file into src/images/screenshots/ to replace the placeholder. */
  screenshot: string;
}

export const PRODUCTS: SoftwareProduct[] = [
  {
    id: 'fieldprime',
    name: 'FieldPrime',
    tagline: 'Field workforce operations and HRMS',
    description:
      'Run field teams from a web admin panel, a vendor portal and an Android app. Multi-tenant, with roles for vendor admin, company admin, operations manager, field supervisor and field worker.',
    features: [
      { icon: 'shield', text: 'GPS attendance with selfie punch' },
      { icon: 'navigation', text: 'Live route tracking with cleaned GPS tracks and road matching' },
      { icon: 'clipboard', text: 'Task dispatch with a custom form builder' },
      { icon: 'mapPin', text: 'Site visits and reports' },
      { icon: 'receipt', text: 'Payroll' },
      { icon: 'smartphone', text: 'Android app with background GPS' },
    ],
    builtFor: 'Companies with field teams',
    stack: ['FastAPI', 'React Native', 'Leaflet'],
    href: 'https://fp.cyberlink.co.in/',
    showcasePath: '/products/fieldprime',
    screenshot: 'fieldprime.png',
  },
  {
    id: 'hotelwifi',
    name: 'HotelWifi',
    // TODO: add real features
    tagline: 'Guest WiFi platform for hotels',
    description: 'Software that helps hotels provide WiFi to their guests.',
    features: [], // TODO: add real features
    builtFor: 'Hotels',
    stack: [], // TODO: add real tech stack
    href: 'https://app.cyberlink.co.in/',
    showcasePath: '/products/hotelwifi',
    screenshot: 'hotelwifi.png',
  },
  {
    id: 'cyberlinkhr',
    name: 'CyberlinkHR',
    tagline: 'Multi-tenant HRMS for Indian businesses',
    description:
      'Employee records to payroll, across a web app, a vendor panel and a mobile app. Sign-in is protected with 2FA and personal data is encrypted.',
    features: [
      { icon: 'users', text: 'Employees, leave and loans' },
      { icon: 'mapPin', text: 'Attendance by GPS geofence and biometric' },
      { icon: 'receipt', text: 'Payroll with PF, ESIC, PT, TDS and statutory forms' },
      { icon: 'barChart', text: 'Recruitment, performance and helpdesk' },
      { icon: 'fileBadge', text: 'Document vault and HR letters' },
      { icon: 'shield', text: '2FA and encrypted personal data' },
    ],
    builtFor: 'Indian SMEs and mid-size companies',
    stack: ['Node.js', 'React', 'PostgreSQL'],
    href: 'https://hrms.cyberlink.co.in/',
    showcasePath: '/products/cyberlinkhr',
    screenshot: 'cyberlinkhr.png',
  },
  {
    id: 'agentpro',
    name: 'AgentPro',
    tagline: 'AI marketing automation',
    description:
      'Finds business leads, writes to them, follows up and sorts the replies, so you only step in when someone is interested.',
    features: [
      { icon: 'database', text: 'Finds business leads from public sources' },
      { icon: 'bot', text: 'Writes personalised cold emails with AI' },
      { icon: 'mail', text: 'Sends and follows up automatically' },
      { icon: 'inbox', text: 'Sorts replies: hot, interested, question, cold' },
      { icon: 'flame', text: 'Alerts the owner' },
      { icon: 'layers', text: 'Multi-tenant and white-label ready' },
    ],
    builtFor: 'Agencies and local businesses',
    stack: ['Node.js', 'React', 'Gemini AI'],
    href: 'https://agent.cyberlink.co.in/',
    showcasePath: '/products/agentpro',
    screenshot: 'agentpro.png',
  },
];

export const CAPABILITIES = ['Multi-tenant SaaS', 'Web and mobile', 'AI automation', 'Built in Hyderabad'];

/** Technologies named across the products above; shown in the strip under the hero. */
export const TECH_STACK = ['FastAPI', 'React', 'React Native', 'Node.js', 'PostgreSQL', 'Leaflet', 'Gemini AI'];

import type { ReactNode } from 'react';
import { PRODUCTS, type ProductId } from '../data/software';

/* Every mention of a product (or what it does) links to that product's own website. */

export const siteOf = (id: ProductId) => PRODUCTS.find(p => p.id === id)!.href;

const KEYWORDS: Record<string, ProductId> = {
  FieldPrime: 'fieldprime',
  CyberlinkHR: 'cyberlinkhr',
  HRMS: 'cyberlinkhr',
  HotelWifi: 'hotelwifi',
  AgentPro: 'agentpro',
};

const PATTERN = new RegExp(`\\b(${Object.keys(KEYWORDS).join('|')})\\b`, 'g');

export function ProductLink({ id, children }: { id: ProductId; children: ReactNode }) {
  return (
    <a className="plink" href={siteOf(id)} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

/** A piece of text with any product names in it turned into links. */
export function Linked({ text }: { text: string }) {
  // split() with a capture group puts the matches at the odd positions
  return (
    <>
      {text.split(PATTERN).map((part, i) =>
        i % 2 ? <ProductLink key={i} id={KEYWORDS[part]}>{part}</ProductLink> : part,
      )}
    </>
  );
}

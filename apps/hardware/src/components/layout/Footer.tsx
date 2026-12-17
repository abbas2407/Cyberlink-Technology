import { Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { ADDRESS, EMAILS, PHONE, PHONE_ALT } from '../../data/site'
import { FOOTER_CATEGORIES } from '../../data/quote'
import { openQuote } from '../../lib/ui'
import { scrollToId } from '../../lib/scroll'

const col = 'text-left text-[16px] leading-[2.1] text-white/75 transition-colors hover:text-white'
const plain = 'text-[16px] leading-[2.1] text-white/75'

export function Footer() {
  return (
    <footer id="contact" className="bg-footer text-white">
      <div className="container-x py-20 md:py-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1.3fr]">
          <div>
            <Logo light height={34} />
            <p className="mt-5 max-w-[34ch] text-[16px] text-white/70">
              Servers, storage, memory and networking parts. Tested in Hyderabad. Shipped across India and overseas.
            </p>
          </div>

          <nav aria-label="Components">
            <h2 className="text-[16px] font-bold text-white">Components</h2>
            <ul className="mt-3">
              {FOOTER_CATEGORIES.map((c) => (
                <li key={c.label}>
                  <button type="button" onClick={() => openQuote({ category: c.category })} className={col}>{c.label}</button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[16px] font-bold text-white">Support</h2>
            <ul className="mt-3">
              <li><button type="button" onClick={() => openQuote()} className={col}>Request a quote</button></li>
              <li className={plain}>Warranty, 90 days</li>
              <li className={plain}>GST invoices</li>
              <li className={plain}>Ships Pan-India and overseas</li>
            </ul>
          </div>

          <nav aria-label="Company">
            <h2 className="text-[16px] font-bold text-white">Company</h2>
            <ul className="mt-3">
              <li><button type="button" onClick={() => scrollToId('about')} className={col}>About us</button></li>
              <li><button type="button" onClick={() => scrollToId('components')} className={col}>Components</button></li>
              <li><button type="button" onClick={() => scrollToId('hero')} className={col}>Back to top</button></li>
            </ul>
          </nav>

          <div>
            <h2 className="text-[16px] font-bold text-white">Contact</h2>
            <ul className="mt-3 space-y-3 text-[16px] text-white/75">
              <li className="flex gap-3"><Phone size={18} aria-hidden="true" className="mt-1.5 shrink-0" /><a href="tel:+919391440440" className="hover:text-white">{PHONE}</a></li>
              <li className="flex gap-3"><Phone size={18} aria-hidden="true" className="mt-1.5 shrink-0" /><a href="tel:+919396440440" className="hover:text-white">{PHONE_ALT}</a></li>
              {EMAILS.map((e) => (
                <li key={e} className="flex gap-3"><Mail size={18} aria-hidden="true" className="mt-1.5 shrink-0" /><a href={`mailto:${e}`} className="break-all hover:text-white">{e}</a></li>
              ))}
              <li className="flex gap-3"><MapPin size={18} aria-hidden="true" className="mt-1.5 shrink-0" /><span>{ADDRESS}</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-white/15 pt-8">
          <p className="text-[16px] text-white/60">© {new Date().getFullYear()} Cyberlink Technology. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

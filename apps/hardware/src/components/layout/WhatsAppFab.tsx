import { MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { WHATSAPP_URL } from '../../data/site'

/** Floating WhatsApp button. Pulses once every 10s. */
export function WhatsAppFab() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      data-cursor="Chat"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 2 }}
      className="push-fixed fixed bottom-[88px] right-4 z-[65] grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl lg:bottom-8 lg:right-8"
      style={{ animation: 'wa-pulse 10s infinite' }}
    >
      <MessageCircle size={28} aria-hidden="true" />
    </motion.a>
  )
}

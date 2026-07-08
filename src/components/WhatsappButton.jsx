import { MessageCircle } from 'lucide-react'

export default function WhatsappButton() {
  return (
    <a
      href="https://wa.me/94777253576"
      target="_blank"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 shadow-xl hover:bg-green-700"
    >
      <MessageCircle size={28} />
    </a>
  )
}

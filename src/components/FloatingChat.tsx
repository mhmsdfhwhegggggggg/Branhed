import { MessageCircle } from 'lucide-react';

export default function FloatingChat() {
  return (
    <a
      href="https://t.me/BAMBE11"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 w-14 h-14 bg-blue-500 hover:bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30 transition-all hover:scale-110"
    >
      <MessageCircle size={24} />
    </a>
  );
}

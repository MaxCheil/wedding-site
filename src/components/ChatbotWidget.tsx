import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { getBotReply, QUICK_CHAT_PROMPTS, type ChatMessage } from '../utils/chatbotBrain';

interface ChatbotWidgetProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
}

export const ChatbotWidget: React.FC<ChatbotWidgetProps> = ({ isOpen, onToggle }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Bonjour ! Je suis l’assistant du mariage de Camille & Maxence. Posez-moi une question sur le lieu, les horaires, le dress code ou les hébergements.',
    },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: 'user', text: trimmed };
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      text: getBotReply(trimmed),
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {isOpen ? (
        <div className="flex h-[460px] w-[340px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#B85A3A]/30 bg-[#FFFDF9] shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#9E4424] px-4 py-3 text-[#FAF6EE]">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF6EE]/20">
                <Sparkles className="h-4 w-4 text-[#FAF6EE]" />
              </span>
              <div>
                <div className="text-sm font-semibold">Assistant Mariage</div>
                <div className="text-[11px] text-[#FAF6EE]/80">Camille &amp; Maxence • En ligne</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onToggle(false)}
              aria-label="Fermer le chatbot"
              className="rounded-lg p-1 text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#FAF5EE]/60 p-3.5 text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'rounded-br-sm bg-[#B85A3A] text-white'
                      : 'rounded-bl-sm border border-[#E8D5C4] bg-[#FFFDF9] text-[#2C211B]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Quick prompts */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-[#E8D5C4] bg-[#FFFDF9] px-3 py-2">
            {QUICK_CHAT_PROMPTS.slice(0, 4).map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="shrink-0 rounded-full border border-[#B85A3A]/30 bg-[#FAF5EE] px-2.5 py-1 text-[11px] font-medium text-[#934227] transition hover:bg-[#B85A3A] hover:text-white"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-[#E8D5C4] bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Posez votre question..."
              className="flex-1 rounded-xl border border-[#E8D5C4] bg-[#FAF5EE]/50 px-3 py-2 text-xs outline-none focus:border-[#B85A3A]"
            />
            <button
              type="submit"
              aria-label="Envoyer"
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#B85A3A] text-white transition hover:bg-[#934227]"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => onToggle(true)}
          aria-label="Ouvrir le mini-chatbot"
          className="group flex items-center gap-2.5 rounded-full bg-[#9E4424] px-4 py-3 text-sm font-semibold text-[#FAF6EE] shadow-xl transition hover:scale-105 hover:bg-[#7E341A]"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="hidden sm:inline">Questions ?</span>
        </button>
      )}
    </div>
  );
};

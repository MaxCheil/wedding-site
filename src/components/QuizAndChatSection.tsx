import React, { useState } from 'react';
import { Award, CheckCircle2, HelpCircle, MessageCircle, RotateCcw, Send, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS, type QuizQuestion } from '../data/weddingData';
import { getBotReply, QUICK_CHAT_PROMPTS, type ChatMessage } from '../utils/chatbotBrain';

const QUIZ_TOTAL_QUESTIONS = 6;
const QUIZ_FIXED_TAIL_COUNT = 2;

function buildQuizSession(
  questions: QuizQuestion[],
  totalCount = QUIZ_TOTAL_QUESTIONS,
  fixedTailCount = QUIZ_FIXED_TAIL_COUNT
): QuizQuestion[] {
  if (questions.length <= totalCount) return questions;
  const splitIdx = Math.max(0, questions.length - fixedTailCount);
  const pool = [...questions.slice(0, splitIdx)];
  const tail = questions.slice(splitIdx);

  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const randomCount = Math.max(0, totalCount - tail.length);
  return [...pool.slice(0, randomCount), ...tail];
}

export const QuizAndChatSection: React.FC = () => {
  // Quiz state
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>(() =>
    buildQuizSession(QUIZ_QUESTIONS)
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // Embedded Chatbot state
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      sender: 'bot',
      text: 'Bienvenue dans notre espace d’aide ! Posez-moi n’importe quelle question sur le week-end du 11 septembre à Haverskerque.',
    },
  ]);
  const [chatInput, setChatInput] = useState('');

  const currentQuestion = quizQuestions[currentIdx];

  const handleSelectOption = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < quizQuestions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const resetQuiz = () => {
    setQuizQuestions(buildQuizSession(QUIZ_QUESTIONS));
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const handleSendChat = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      { id: `b-${Date.now() + 1}`, sender: 'bot', text: getBotReply(trimmed) },
    ]);
    setChatInput('');
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="font-script text-5xl text-[#B24F30] sm:text-6xl">
          Quiz et Mini-Chatbot
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-[#785545] sm:text-base">
          Testez vos connaissances sur nos voyages et obtenez des réponses instantanées pour organiser votre venue.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Quiz Interactif */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#B85A3A]/20 bg-[#FFFDF9] p-6 shadow-sm sm:p-8">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B85A3A]/10 px-3 py-1 text-xs font-semibold text-[#B24F30]">
                <HelpCircle className="h-3.5 w-3.5" />
                Quiz Voyage &amp; Mariage
              </span>
              {!finished && (
                <span className="text-xs font-semibold text-[#6B5649]">
                  Question {currentIdx + 1} / {quizQuestions.length}
                </span>
              )}
            </div>

            {finished ? (
              <div className="mt-8 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#C99342]/15 text-[#9B6D22]">
                  <Award className="h-8 w-8" />
                </div>
                <h2 className="mt-4 font-serif text-3xl font-bold text-[#2C211B]">
                  Score : {score} / {quizQuestions.length}
                </h2>
                <p className="mt-2 text-sm text-[#6B5649]">
                  {score === quizQuestions.length
                    ? 'Bravo ! Vous connaissez Camille et Maxence sur le bout des doigts.'
                    : score >= 4
                      ? 'Très beau score ! Vous êtes prêt(e) pour le grand jour à Haverskerque.'
                      : 'Aïe… révise encore tes classiques avant le jour J ! Un petit tour sur notre Carnet de Voyage s’impose avant le 11 septembre.'}
                </p>
                <button
                  type="button"
                  onClick={resetQuiz}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#B85A3A] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#B24F30]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Rejouer le Quiz
                </button>
              </div>
            ) : (
              <div className="mt-6">
                <h2 className="font-serif text-2xl font-semibold text-[#2C211B]">
                  {currentQuestion.question}
                </h2>

                <div className="mt-5 space-y-2.5">
                  {currentQuestion.options.map((option, idx) => {
                    const isPicked = selectedOption === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;
                    const showResult = selectedOption !== null;

                    let style =
                      'border-[#E8D5C4] bg-[#FAF5EE]/60 text-[#2C211B] hover:border-[#B85A3A]';
                    if (showResult) {
                      if (isCorrect) {
                        style = 'border-[#5E715B] bg-[#5E715B]/15 font-semibold text-[#2E3D2C]';
                      } else if (isPicked) {
                        style = 'border-[#B24F30] bg-[#B24F30]/10 text-[#B24F30]';
                      } else {
                        style = 'border-[#E8D5C4] bg-[#FAF5EE]/40 text-[#6B5649] opacity-65';
                      }
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={showResult}
                        onClick={() => handleSelectOption(idx)}
                        className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition ${style}`}
                      >
                        <span>{option}</span>
                        {showResult && isCorrect && <CheckCircle2 className="h-4 w-4 text-[#5E715B]" />}
                        {showResult && isPicked && !isCorrect && (
                          <XCircle className="h-4 w-4 text-[#B24F30]" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="mt-5 rounded-xl border border-[#DFB397] bg-[#F4EAE0]/70 p-4 text-xs leading-relaxed text-[#4A372D]">
                    <strong className="text-[#B24F30]">Le saviez-vous ?</strong>{' '}
                    {currentQuestion.funFact}
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="rounded-full bg-[#B24F30] px-5 py-2 text-xs font-semibold text-[#FAF6EE] transition hover:bg-[#7E341A]"
                      >
                        {currentIdx + 1 < quizQuestions.length
                          ? 'Question suivante →'
                          : 'Voir mon score'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Chatbot Intégré */}
        <div className="flex h-[500px] flex-col overflow-hidden rounded-2xl border border-[#B24F30]/25 bg-[#FAF6EE] shadow-sm">
          <div className="flex items-center gap-3 bg-[#B24F30] px-5 py-4 text-[#FAF6EE]">
            <MessageCircle className="h-5 w-5 text-[#FAF6EE]/85" />
            <div>
              <h2 className="font-serif text-xl font-semibold leading-none">
                Mini-Chatbot Interactif
              </h2>
              <p className="mt-1 text-xs text-[#FAF6EE]/80">
                Réponses instantanées sur le mariage
              </p>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#FAF5EE]/60 p-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${m.sender === 'user'
                      ? 'rounded-br-sm bg-[#B85A3A] text-white'
                      : 'rounded-bl-sm border border-[#E8D5C4] bg-[#FFFDF9] text-[#2C211B]'
                    }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-[#E8D5C4] bg-[#FFFDF9] px-4 py-2.5">
            {QUICK_CHAT_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handleSendChat(prompt)}
                className="rounded-full border border-[#B85A3A]/30 bg-[#FAF5EE] px-3 py-1 text-xs font-medium text-[#B24F30] transition hover:bg-[#B85A3A] hover:text-white"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendChat(chatInput);
            }}
            className="flex items-center gap-2 border-t border-[#E8D5C4] bg-white p-3"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Écrivez votre question ici..."
              className="flex-1 rounded-xl border border-[#E8D5C4] bg-[#FAF5EE]/40 px-4 py-2.5 text-sm outline-none focus:border-[#B85A3A]"
            />
            <button
              type="submit"
              aria-label="Envoyer le message"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#B85A3A] text-white transition hover:bg-[#B24F30]"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

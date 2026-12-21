import { Suspense, lazy, useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ChatbotWidget } from './components/ChatbotWidget';
import { HomeSection, type PageId } from './components/HomeSection';
import { WEDDING_CONFIG } from './data/weddingData';

const TravelMapSection = lazy(() =>
  import('./components/TravelMapSection').then((m) => ({ default: m.TravelMapSection }))
);
const ScheduleSection = lazy(() =>
  import('./components/ScheduleSection').then((m) => ({ default: m.ScheduleSection }))
);
const PracticalInfoSection = lazy(() =>
  import('./components/PracticalInfoSection').then((m) => ({ default: m.PracticalInfoSection }))
);
const QuizAndChatSection = lazy(() =>
  import('./components/QuizAndChatSection').then((m) => ({ default: m.QuizAndChatSection }))
);
const RsvpSection = lazy(() =>
  import('./components/RsvpSection').then((m) => ({ default: m.RsvpSection }))
);

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Notre Histoire' },
  { id: 'schedule', label: 'Le Programme' },
  { id: 'travel', label: 'Carnet de Voyage' },
  { id: 'quiz', label: 'Quiz & Chatbot' },
  { id: 'info', label: 'Infos Pratiques' },
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return ['home', 'travel', 'schedule', 'info', 'quiz', 'rsvp'].includes(hash) ? hash : 'home';
}

export function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getInitialPage());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const navigate = (page: PageId) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    window.history.replaceState(null, '', `#${activePage}`);
  }, [activePage]);

  return (
    <div className="bg-parchment-texture flex min-h-screen flex-col overflow-x-hidden text-[#4A2B1D]">
      {/* Barre de navigation */}
      <header className="sticky top-0 z-40 border-b border-[#9E4424]/15 bg-[#FAF6EE]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="text-left font-serif text-base font-bold tracking-wide text-[#9E4424] transition hover:opacity-80 sm:text-xl"
          >
            CAMILLE &amp; MAXENCE <span className="font-normal text-[#C66D49]">•</span>{' '}
            <span className="text-sm font-semibold text-[#4A2B1D] sm:text-base">
              {WEDDING_CONFIG.dateShort}
            </span>
          </button>

          {/* Navigation Desktop */}
          <nav className="hidden items-center gap-6 md:flex" aria-label="Navigation principale">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`relative py-1 text-sm font-medium transition ${
                    isActive ? 'text-[#9E4424]' : 'text-[#4A2B1D] hover:text-[#9E4424]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#9E4424]" />
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => navigate('rsvp')}
              className={`rounded-xl px-5 py-2 text-sm font-semibold transition ${
                activePage === 'rsvp'
                  ? 'bg-[#7E341A] text-[#FAF6EE] shadow-sm'
                  : 'bg-[#9E4424] text-[#FAF6EE] hover:bg-[#7E341A]'
              }`}
            >
              RSVP
            </button>
          </nav>

          {/* Bouton menu mobile */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8D5C4] text-[#2C211B] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Menu Mobile */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E8D5C4] bg-[#FFFDF9] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`rounded-xl px-4 py-2.5 text-left text-sm font-medium transition ${
                    activePage === item.id
                      ? 'bg-[#F4EAE0] font-semibold text-[#934227]'
                      : 'text-[#4A372D] hover:bg-[#FAF5EE]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => navigate('rsvp')}
                className="mt-1 rounded-xl bg-[#9E4424] px-4 py-3 text-center text-sm font-semibold text-[#FAF6EE]"
              >
                RSVP &amp; Confirmation
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Contenu principal */}
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="flex min-h-[50vh] items-center justify-center text-sm text-[#6B5649]">
              Chargement…
            </div>
          }
        >
          {activePage === 'home' && (
            <HomeSection onNavigate={navigate} onOpenChat={() => setChatOpen(true)} />
          )}
          {activePage === 'travel' && <TravelMapSection />}
          {activePage === 'schedule' && <ScheduleSection />}
          {activePage === 'info' && <PracticalInfoSection onOpenChat={() => setChatOpen(true)} />}
          {activePage === 'quiz' && <QuizAndChatSection />}
          {activePage === 'rsvp' && <RsvpSection />}
        </Suspense>
      </main>

      {/* Pied de page */}
      <footer className="border-t border-[#9E4424]/15 bg-[#FAF6EE] px-4 py-8 text-center text-xs text-[#785545]">
        <div className="mx-auto max-w-5xl space-y-1.5">
          <div className="font-script text-3xl text-[#9E4424]">
            {WEDDING_CONFIG.coupleNames}
          </div>
          <p className="font-serif text-sm font-semibold text-[#4A2B1D]">
            {WEDDING_CONFIG.dateDisplay} • {WEDDING_CONFIG.venueTitle}
          </p>
          <p>
            {WEDDING_CONFIG.venueName}, {WEDDING_CONFIG.venueAddress}
          </p>
        </div>
      </footer>

      {/* Mini-Chatbot flottant */}
      <ChatbotWidget isOpen={chatOpen} onToggle={setChatOpen} />
    </div>
  );
}

export default App;

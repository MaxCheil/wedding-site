import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Music, UserPlus, Utensils } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingData';
import { BotanicalDivider } from './BotanicalDecor';

interface RsvpSubmission {
  lastName: string;
  firstName: string;
  attending: 'yes' | 'no';
  rebond: 'yes' | 'no';
  dietary: string;
  hasPlusOne: boolean;
  plusOneLastName: string;
  plusOneFirstName: string;
  plusOneDietary: string;
  song: string;
  submittedAt: string;
  syncedToSheet: boolean;
}

const STORAGE_KEY = 'cm_wedding_rsvp_v1';

export const RsvpSection: React.FC = () => {
  const [savedRsvp, setSavedRsvp] = useState<RsvpSubmission | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as RsvpSubmission) : null;
    } catch {
      return null;
    }
  });

  const [lastName, setLastName] = useState(savedRsvp?.lastName ?? '');
  const [firstName, setFirstName] = useState(savedRsvp?.firstName ?? '');
  const [attending, setAttending] = useState<'yes' | 'no'>(savedRsvp?.attending ?? 'yes');
  const [rebond, setRebond] = useState<'yes' | 'no'>(savedRsvp?.rebond ?? 'yes');
  const [dietary, setDietary] = useState(savedRsvp?.dietary ?? '');

  const [hasPlusOne, setHasPlusOne] = useState(savedRsvp?.hasPlusOne ?? false);
  const [plusOneLastName, setPlusOneLastName] = useState(savedRsvp?.plusOneLastName ?? '');
  const [plusOneFirstName, setPlusOneFirstName] = useState(savedRsvp?.plusOneFirstName ?? '');
  const [plusOneDietary, setPlusOneDietary] = useState(savedRsvp?.plusOneDietary ?? '');

  const [song, setSong] = useState(savedRsvp?.song ?? '');
  const [editing, setEditing] = useState(!savedRsvp);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmitRsvp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lastName.trim() || !firstName.trim()) return;

    setSubmitting(true);
    let syncedToSheet = false;

    const payload = {
      lastName: lastName.trim(),
      firstName: firstName.trim(),
      attending: attending === 'yes' ? 'Oui' : 'Non',
      rebond: attending === 'yes' && rebond === 'yes' ? 'Oui' : 'Non',
      dietary: attending === 'yes' ? dietary.trim() || 'Aucun' : '-',
      hasPlusOne: attending === 'yes' && hasPlusOne ? 'Oui' : 'Non',
      plusOneLastName: attending === 'yes' && hasPlusOne ? plusOneLastName.trim() : '',
      plusOneFirstName: attending === 'yes' && hasPlusOne ? plusOneFirstName.trim() : '',
      plusOneDietary:
        attending === 'yes' && hasPlusOne ? plusOneDietary.trim() || 'Aucun' : '',
      song: attending === 'yes' ? song.trim() : '',
      submittedAt: new Date().toLocaleString('fr-FR'),
    };

    if (WEDDING_CONFIG.rsvpWebhookUrl) {
      try {
        await fetch(WEDDING_CONFIG.rsvpWebhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        syncedToSheet = true;
      } catch {
        syncedToSheet = false;
      }
    }

    const submission: RsvpSubmission = {
      lastName: lastName.trim(),
      firstName: firstName.trim(),
      attending,
      rebond,
      dietary: dietary.trim(),
      hasPlusOne: attending === 'yes' && hasPlusOne,
      plusOneLastName: plusOneLastName.trim(),
      plusOneFirstName: plusOneFirstName.trim(),
      plusOneDietary: plusOneDietary.trim(),
      song: song.trim(),
      submittedAt: new Date().toLocaleDateString('fr-FR'),
      syncedToSheet,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(submission));
    setSavedRsvp(submission);
    setSubmitting(false);
    setEditing(false);
  };

  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <h1 className="font-script text-5xl text-[#9E4424] sm:text-6xl">
            Confirmer votre présence
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#785545] sm:text-base">
            Merci de nous faire parvenir votre réponse avant le{' '}
            <strong className="text-[#9E4424]">{WEDDING_CONFIG.rsvpDeadline}</strong>.
          </p>
          <BotanicalDivider className="mx-auto mt-3 h-6 w-44" />
        </div>

        <div className="fairepart-ivory mt-10 rounded-2xl border-2 border-[#9E4424]/30 p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-semibold text-[#4A2B1D]">Formulaire RSVP</h2>

          {!editing && savedRsvp ? (
            <div className="mt-6 rounded-2xl border border-[#5E715B]/30 bg-[#5E715B]/10 p-6">
              <div className="flex items-center gap-2.5 text-[#3F513D]">
                <CheckCircle2 className="h-6 w-6 shrink-0" />
                <h3 className="font-serif text-2xl font-semibold">
                  Merci {savedRsvp.firstName} {savedRsvp.lastName} !
                </h3>
              </div>
              <p className="mt-2 text-sm text-[#4A372D]">
                Votre réponse a bien été enregistrée le {savedRsvp.submittedAt}.
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-[#4A372D]">
                <li>
                  <strong>Présence le samedi 11 septembre :</strong>{' '}
                  {savedRsvp.attending === 'yes' ? 'Oui, avec joie !' : 'Non, à regret'}
                </li>
                {savedRsvp.attending === 'yes' && (
                  <>
                    <li>
                      <strong>Rebond le dimanche à 12h00 :</strong>{' '}
                      {savedRsvp.rebond === 'yes' ? 'Oui' : 'Non'}
                    </li>
                    {savedRsvp.dietary && (
                      <li>
                        <strong>Régime alimentaire :</strong> {savedRsvp.dietary}
                      </li>
                    )}
                    {savedRsvp.hasPlusOne && (
                      <li>
                        <strong>Accompagnant (+1) :</strong> {savedRsvp.plusOneFirstName}{' '}
                        {savedRsvp.plusOneLastName}
                        {savedRsvp.plusOneDietary ? ` (${savedRsvp.plusOneDietary})` : ''}
                      </li>
                    )}
                    {savedRsvp.song && (
                      <li>
                        <strong>Chanson pour danser :</strong> {savedRsvp.song}
                      </li>
                    )}
                  </>
                )}
              </ul>
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="mt-5 rounded-full border border-[#B85A3A]/40 bg-[#FFFDF9] px-5 py-2 text-xs font-semibold text-[#934227] transition hover:bg-[#B85A3A] hover:text-white"
              >
                Modifier ma réponse
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitRsvp} className="mt-5 space-y-5">
              {/* Nom & Prénom */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="rsvp-lastname"
                    className="block text-sm font-semibold text-[#2C211B]"
                  >
                    Nom *
                  </label>
                  <input
                    id="rsvp-lastname"
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Ex. Dupont"
                    className="mt-1.5 w-full rounded-xl border border-[#DFB397] bg-[#FAF5EE]/40 px-4 py-2.5 text-sm text-[#2C211B] outline-none transition focus:border-[#B85A3A] focus:bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rsvp-firstname"
                    className="block text-sm font-semibold text-[#2C211B]"
                  >
                    Prénom *
                  </label>
                  <input
                    id="rsvp-firstname"
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Ex. Sophie"
                    className="mt-1.5 w-full rounded-xl border border-[#DFB397] bg-[#FAF5EE]/40 px-4 py-2.5 text-sm text-[#2C211B] outline-none transition focus:border-[#B85A3A] focus:bg-white"
                  />
                </div>
              </div>

              {/* Présence */}
              <div>
                <span className="block text-sm font-semibold text-[#2C211B]">
                  Serez-vous des nôtres le samedi 11 septembre ?
                </span>
                <div className="mt-2 flex flex-wrap gap-3">
                  <label
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-sm transition ${
                      attending === 'yes'
                        ? 'border-[#B85A3A] bg-[#B85A3A]/10 font-semibold text-[#934227]'
                        : 'border-[#E8D5C4] text-[#6B5649]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attending"
                      checked={attending === 'yes'}
                      onChange={() => setAttending('yes')}
                      className="accent-[#B85A3A]"
                    />
                    Oui, avec joie !
                  </label>
                  <label
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-sm transition ${
                      attending === 'no'
                        ? 'border-[#4A2B1D] bg-[#4A2B1D]/10 font-semibold text-[#4A2B1D]'
                        : 'border-[#E6D9C7] text-[#785545]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attending"
                      checked={attending === 'no'}
                      onChange={() => setAttending('no')}
                      className="accent-[#4A2B1D]"
                    />
                    Non, à regret
                  </label>
                </div>
              </div>

              {attending === 'yes' && (
                <>
                  {/* Rebond du dimanche */}
                  <div>
                    <span className="block text-sm font-semibold text-[#2C211B]">
                      Présence au rebond du dimanche vers 12h00 ?
                    </span>
                    <div className="mt-2 flex gap-4 text-sm">
                      <label className="inline-flex cursor-pointer items-center gap-2">
                        <input
                          type="radio"
                          name="rebond"
                          checked={rebond === 'yes'}
                          onChange={() => setRebond('yes')}
                          className="accent-[#B85A3A]"
                        />
                        Oui
                      </label>
                      <label className="inline-flex cursor-pointer items-center gap-2">
                        <input
                          type="radio"
                          name="rebond"
                          checked={rebond === 'no'}
                          onChange={() => setRebond('no')}
                          className="accent-[#B85A3A]"
                        />
                        Non
                      </label>
                    </div>
                  </div>

                  {/* Régime alimentaire invité principal */}
                  <div>
                    <label
                      htmlFor="rsvp-diet"
                      className="flex items-center gap-1.5 text-sm font-semibold text-[#2C211B]"
                    >
                      <Utensils className="h-3.5 w-3.5 text-[#B85A3A]" />
                      Régime alimentaire / Allergies (pour le dîner)
                    </label>
                    <input
                      id="rsvp-diet"
                      type="text"
                      value={dietary}
                      onChange={(e) => setDietary(e.target.value)}
                      placeholder="Aucun, végétarien, sans gluten, allergie..."
                      className="mt-1.5 w-full rounded-xl border border-[#DFB397] bg-[#FAF5EE]/40 px-4 py-2.5 text-sm outline-none focus:border-[#B85A3A] focus:bg-white"
                    />
                  </div>

                  {/* Section +1 */}
                  <div className="rounded-xl border border-[#E8D5C4] bg-[#FAF5EE]/65 p-4">
                    <label className="flex cursor-pointer items-center justify-between gap-3">
                      <span className="flex items-center gap-2 text-sm font-semibold text-[#2C211B]">
                        <UserPlus className="h-4 w-4 text-[#B85A3A]" />
                        Je viens accompagné(e) d’un(e) +1
                      </span>
                      <input
                        type="checkbox"
                        checked={hasPlusOne}
                        onChange={(e) => setHasPlusOne(e.target.checked)}
                        className="h-4 w-4 rounded accent-[#B85A3A]"
                      />
                    </label>

                    {hasPlusOne && (
                      <div className="mt-4 space-y-3 border-t border-[#E8D5C4] pt-4">
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="plusone-lastname"
                              className="block text-xs font-semibold text-[#2C211B]"
                            >
                              Nom du +1 *
                            </label>
                            <input
                              id="plusone-lastname"
                              type="text"
                              required={hasPlusOne}
                              value={plusOneLastName}
                              onChange={(e) => setPlusOneLastName(e.target.value)}
                              placeholder="Nom"
                              className="mt-1 w-full rounded-xl border border-[#DFB397] bg-white px-3.5 py-2 text-sm outline-none focus:border-[#B85A3A]"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="plusone-firstname"
                              className="block text-xs font-semibold text-[#2C211B]"
                            >
                              Prénom du +1 *
                            </label>
                            <input
                              id="plusone-firstname"
                              type="text"
                              required={hasPlusOne}
                              value={plusOneFirstName}
                              onChange={(e) => setPlusOneFirstName(e.target.value)}
                              placeholder="Prénom"
                              className="mt-1 w-full rounded-xl border border-[#DFB397] bg-white px-3.5 py-2 text-sm outline-none focus:border-[#B85A3A]"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="plusone-diet"
                            className="block text-xs font-semibold text-[#2C211B]"
                          >
                            Régime alimentaire / Allergies du +1
                          </label>
                          <input
                            id="plusone-diet"
                            type="text"
                            value={plusOneDietary}
                            onChange={(e) => setPlusOneDietary(e.target.value)}
                            placeholder="Aucun, végétarien, sans gluten, allergie..."
                            className="mt-1 w-full rounded-xl border border-[#DFB397] bg-white px-3.5 py-2 text-sm outline-none focus:border-[#B85A3A]"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Chanson */}
                  <div>
                    <label
                      htmlFor="rsvp-song"
                      className="flex items-center gap-1.5 text-sm font-semibold text-[#2C211B]"
                    >
                      <Music className="h-3.5 w-3.5 text-[#B85A3A]" />
                      Une chanson qui vous fera danser à coup sûr ?
                    </label>
                    <input
                      id="rsvp-song"
                      type="text"
                      value={song}
                      onChange={(e) => setSong(e.target.value)}
                      placeholder="Artiste & titre"
                      className="mt-1.5 w-full rounded-xl border border-[#DFB397] bg-[#FAF5EE]/40 px-4 py-2.5 text-sm outline-none focus:border-[#B85A3A] focus:bg-white"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#9E4424] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#FAF6EE] shadow-sm transition hover:bg-[#7E341A] disabled:opacity-60"
              >
                {submitting ? 'Enregistrement en cours...' : 'Envoyer ma réponse'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

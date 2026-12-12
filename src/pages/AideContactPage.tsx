import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Phone } from 'lucide-react';
import { EMERGENCY_NUMBERS, EXTERNAL_LINKS } from '../data/siteContent';

export function AideContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Enseignant');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-20">
      <header className="space-y-4 max-w-3xl">
        <p className="text-xs font-medium text-[#38BDF8]">Écoute, protection &amp; contact</p>
        <h1 className="font-display text-4xl lg:text-5xl font-semibold tracking-tight text-[#F8FAFC] leading-tight">
          Numéros d’aide &amp; contact
        </h1>
        <p className="text-base lg:text-lg leading-relaxed text-[#94A3B8]">
          En cas de harcèlement, de violence en ligne ou de mal-être, ne restez pas seul. Des
          équipes formées vous écoutent gratuitement et de façon confidentielle.
        </p>
      </header>

      {/* Emergency Numbers Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {EMERGENCY_NUMBERS.map((item) => (
          <article
            key={item.number}
            className="bg-[#121721] border border-white/8 rounded-2xl p-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <p className="text-xs text-[#E5B97C]">{item.availability}</p>
              <p className="font-display text-4xl font-semibold text-[#F8FAFC] tabular-nums">
                {item.number}
              </p>
              <h2 className="font-display text-xl font-medium text-[#E2E8F0]">{item.title}</h2>
              <p className="text-sm leading-relaxed text-[#94A3B8]">{item.description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-white/6">
              <a
                href={item.href}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#F1F5F9] text-[#0B0E14] text-xs font-semibold hover:bg-[#38BDF8] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                Appeler le {item.number}
              </a>
              <a
                href={item.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              >
                Site officiel
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </section>

      {/* Contact Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-4 border-t border-white/8">
        <div className="lg:col-span-5 space-y-4">
          <h2 className="font-display text-3xl font-semibold text-[#F8FAFC]">
            Écrire à l’équipe éditoriale
          </h2>
          <p className="text-sm leading-relaxed text-[#94A3B8]">
            Vous souhaitez suggérer une ressource pédagogique, signaler un lien brisé ou poser une
            question sur les supports EVAR &amp; EVARS ? Utilisez ce formulaire pour préparer votre
            message.
          </p>
          <div className="pt-4 space-y-2 text-sm text-[#94A3B8]">
            <p className="text-[#F8FAFC] font-medium">Canaux directs</p>
            <a
              href={EXTERNAL_LINKS.youtubeChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
            >
              YouTube @EVAREVARS
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={EXTERNAL_LINKS.originalSite}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
            >
              Google Sites EVAR &amp; EVARS
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="bg-[#121721] border border-[#38BDF8]/35 rounded-2xl p-8 space-y-4">
              <div className="flex items-center gap-3 text-[#38BDF8]">
                <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
                  Message enregistré avec succès
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[#94A3B8]">
                Merci {name}. Ce formulaire étant une démonstration locale, aucun courriel n’a été
                transmis à un serveur externe. Vous pouvez retrouver les coordonnées et contenus
                officiels sur la chaîne YouTube @EVAREVARS ou le site d’origine.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="px-4 py-2 rounded-md border border-white/15 text-xs font-medium text-[#F8FAFC] hover:bg-white/6 transition-colors cursor-pointer"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-[#121721] border border-white/8 rounded-2xl p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#CBD5E1]">Nom complet</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Camille Laurent"
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#0B0E14] border border-white/10 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#38BDF8]/60 transition-colors"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#CBD5E1]">Adresse e-mail</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="camille@exemple.fr"
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#0B0E14] border border-white/10 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#38BDF8]/60 transition-colors"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#CBD5E1]">Votre profil</span>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#0B0E14] border border-white/10 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#38BDF8]/60 transition-colors"
                >
                  <option value="Enseignant">Enseignant / Équipe éducative</option>
                  <option value="Parent">Parent / Famille</option>
                  <option value="Élève">Élève / Ambassadeur</option>
                  <option value="Autre">Autre demande</option>
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#CBD5E1]">Message</span>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Précisez votre question ou la ressource recherchée…"
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#0B0E14] border border-white/10 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#38BDF8]/60 transition-colors resize-none"
                />
              </label>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-md bg-[#F1F5F9] text-[#0B0E14] text-sm font-semibold hover:bg-[#38BDF8] transition-colors cursor-pointer"
              >
                Envoyer le message
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

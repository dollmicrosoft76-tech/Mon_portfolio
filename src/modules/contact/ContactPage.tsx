import { EnvelopeIcon, MapPinIcon, PhoneIcon, ShareIcon } from '@heroicons/react/24/outline';
import { FormEvent, useState } from 'react';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/ui/Reveal';
import { Button } from '../../components/ui/Button';
import { contactService } from '../../services/contact.service';
import { profile, socialLinks } from '../../data/portfolio';

export const ContactPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string>('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      message: String(formData.get('message') ?? ''),
    };

    setIsSubmitting(true);
    const response = await contactService.sendMessage(payload);
    setFeedback(response.message);
    setIsSubmitting(false);
    form.reset();

    const subject = encodeURIComponent(`Contact portfolio - ${payload.name}`);
    const body = encodeURIComponent(`${payload.message}\n\nRéponse souhaitée: ${payload.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="space-y-4">
      <div className="container-shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal>
          <SectionHeading
            eyebrow=""
            title="Discutons d’une opportunité ou d’un projet"
            description="Formulaire, email, téléphone, localisation et CV. La prise de contact reste directe et exploitable."
          />
          <div className="mt-3 space-y-2">
            <div className="surface-card flex items-start gap-4 border border-slate-200/80 p-6 dark:border-white/10">
              <EnvelopeIcon className="mt-1 h-6 w-6 text-primary" />
              <div>
                <p className="font-semibold text-slate-950 dark:text-white">Email</p>
                <a href={`mailto:${profile.email}`} className="text-muted mt-2 block break-all hover:text-primary">
                  {profile.email}
                </a>
              </div>
            </div>
            <div className="surface-card flex items-start gap-4 border border-slate-200/80 p-6 dark:border-white/10">
              <PhoneIcon className="mt-1 h-6 w-6 text-primary" />
              <div>
                <p className="font-semibold text-slate-950 dark:text-white">Téléphone</p>
                <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="text-muted mt-2 block hover:text-primary">
                  {profile.phone}
                </a>
              </div>
            </div>
            <div className="surface-card flex items-start gap-4 border border-slate-200/80 p-6 dark:border-white/10">
              <MapPinIcon className="mt-1 h-6 w-6 text-primary" />
              <div>
                <p className="font-semibold text-slate-950 dark:text-white">Localisation</p>
                <p className="text-muted mt-2">{profile.location}</p>
              </div>
            </div>
            <div className="surface-card flex items-start gap-4 border border-slate-200/80 p-6 dark:border-white/10">
              <ShareIcon className="mt-1 h-6 w-6 text-primary" />
              <div>
                <p className="font-semibold text-slate-950 dark:text-white">Liens utiles</p>
                <div className="mt-2 flex flex-wrap gap-3">
                  {socialLinks.map((social) => (
                    <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="text-muted hover:text-primary">
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <form onSubmit={handleSubmit} className="surface-card border border-slate-200/80 p-8 dark:border-white/10">
            <div className="grid gap-6">
              <label className="grid gap-2">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Nom</span>
                <input
                  name="name"
                  required
                  className="border border-slate-200 bg-white px-4 py-4 outline-none transition focus:border-primary dark:border-white/10 dark:bg-white/5"
                  placeholder="Votre nom complet"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Email</span>
                <input
                  name="email"
                  type="email"
                  required
                  className="border border-slate-200 bg-white px-4 py-4 outline-none transition focus:border-primary dark:border-white/10 dark:bg-white/5"
                  placeholder="nom@entreprise.com"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Message</span>
                <textarea
                  name="message"
                  rows={6}
                  required
                  className="border border-slate-200 bg-white px-4 py-4 outline-none transition focus:border-primary dark:border-white/10 dark:bg-white/5"
                  placeholder="Décrivez l’opportunité, le besoin ou le contexte de votre projet."
                />
              </label>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button type="submit">{isSubmitting ? 'Préparation...' : 'Envoyer le message'}</Button>
              {feedback ? <p className="text-sm text-primary">{feedback}</p> : null}
            </div>
            <p className="text-muted mt-5 text-sm leading-6">
              Le formulaire prépare un email dans votre client de messagerie pour envoyer le message directement à {profile.email}.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

import { useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, Mail, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SuryaMark } from '../components/common/SuryaMark';

type ContactForm = {
  name: string;
  email: string;
  message: string;
};

const emptyForm: ContactForm = { name: '', email: '', message: '' };

export default function ContactPage() {
  const [form, setForm] = useState<ContactForm>(emptyForm);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setForm(emptyForm);
    setIsSent(true);
  };

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setIsSent(false);
  };

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#0a1014] px-4 py-4 text-white sm:px-6">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_18%_4%,rgba(190,240,250,0.13),transparent_30%),radial-gradient(circle_at_85%_78%,rgba(217,119,6,0.12),transparent_30%),linear-gradient(180deg,#0a1014_0%,#0b1c20_45%,#0e0c09_100%)]" />
      <div className="absolute -top-36 left-[52%] -z-10 h-[34rem] w-[34rem] rounded-full bg-cyan-200/5 blur-3xl" />
      <div className="absolute -bottom-40 -right-20 -z-10 h-[28rem] w-[28rem] rounded-full bg-amber-500/10 blur-3xl" />

      <div className="mx-auto flex min-h-[calc(100svh-2rem)] max-w-7xl flex-col">
        <header className="glass-nav-hero flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
          <Link to="/" className="flex items-center gap-2.5">
            <SuryaMark size={38} className="shrink-0 drop-shadow-[0_0_10px_rgba(217,119,6,0.35)]" />
            <span className="text-lg font-bold tracking-tight text-white">SURYA</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-white/75 transition-all hover:bg-white/10 hover:text-white sm:px-4"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Back to home</span>
            <span className="sm:hidden">Back</span>
          </Link>
        </header>

        <section className="flex flex-1 items-center justify-center py-10 sm:py-14">
          <div className="grid w-full max-w-5xl overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.035] shadow-[0_28px_90px_rgba(0,0,0,0.4)] backdrop-blur-xl lg:grid-cols-[0.9fr_1.1fr]">
            <div className="border-b border-white/10 bg-[linear-gradient(145deg,rgba(17,46,51,0.75),rgba(12,19,20,0.55))] p-7 sm:p-10 lg:border-b-0 lg:border-r">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-amber-300/20 bg-amber-400/10 text-amber-200">
                <Mail size={20} />
              </div>
              <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-amber-200/80">Contact SURYA</p>
              <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">Let’s power a smarter energy future.</h1>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60 sm:text-base">
                Tell us how we can help with your renewable-energy operations. Our team will be in touch.
              </p>
              <div className="mt-10 hidden h-px w-full bg-gradient-to-r from-amber-300/40 to-transparent lg:block" />
              <p className="mt-6 hidden text-sm leading-relaxed text-white/45 lg:block">
                From intelligent dispatch to real-time energy visibility, SURYA brings your campus assets together.
              </p>
            </div>

            <form className="p-7 sm:p-10" onSubmit={handleSubmit}>
              <div className="space-y-5">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-white/80">Name</span>
                  <input
                    required
                    value={form.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-amber-300/60 focus:ring-4 focus:ring-amber-300/10"
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-white/80">Email</span>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-amber-300/60 focus:ring-4 focus:ring-amber-300/10"
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-white/80">Message</span>
                  <textarea
                    required
                    value={form.message}
                    onChange={(event) => updateField('message', event.target.value)}
                    className="min-h-32 w-full resize-y rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-amber-300/60 focus:ring-4 focus:ring-amber-300/10"
                    placeholder="How can we help?"
                  />
                </label>
              </div>

              <div className="mt-6 min-h-6" aria-live="polite">
                {isSent && (
                  <p className="flex items-center gap-2 text-sm font-medium text-emerald-300">
                    <CheckCircle2 size={17} />
                    Message sent. Thank you for reaching out.
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.01] active:scale-[0.99]"
                style={{
                  background: 'linear-gradient(135deg, #b45309, #f59e0b)',
                  boxShadow: '0 8px 24px rgba(217, 119, 6, 0.3)',
                }}
              >
                Send message
                <Send size={16} />
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}

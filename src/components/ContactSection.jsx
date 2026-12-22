import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, MessageSquarePlus, Send, UserCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const STORAGE_KEY = 'fauzan_editorial_guestbook_v1';

export default function ContactSection() {
  const { personalInfo, contactInfo, initialComments } = portfolioData;
  const [copied, setCopied] = useState(false);

  // Direct contact form
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  // Guestbook comments
  const [comments, setComments] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return initialComments;
  });

  const [commentForm, setCommentForm] = useState({ name: '', role: '', message: '' });
  const [commentError, setCommentError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
    } catch {
      // ignore storage errors
    }
  }, [comments]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
    } catch {
      // ignore clipboard fallback
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSendForm = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setFormError('Mohon lengkapi Nama, Email, dan Pesan Anda.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError('Format email belum valid.');
      return;
    }

    setFormError('');
    setFormSuccess(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setFormSuccess(false), 4000);
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    const name = commentForm.name.trim();
    const role = commentForm.role.trim();
    const message = commentForm.message.trim();

    if (!name || !message) {
      setCommentError('Nama dan komentar wajib diisi.');
      return;
    }

    const timestamp = new Date().toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const newItem = {
      id: `cmt-${Date.now()}`,
      name,
      role: role || 'Visitor',
      message,
      createdAt: timestamp,
    };

    setComments((prev) => [newItem, ...prev]);
    setCommentError('');
    setCommentForm({ name: '', role: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-24 md:py-32 border-t border-[var(--border-subtle)]"
    >
      {/* Top Status + Giant Two-Line Headline + Email Copy */}
      <div className="mb-14 space-y-6">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)]">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{personalInfo.availability}</span>
        </div>

        <h2 className="font-serif font-bold text-5xl sm:text-6xl md:text-7xl tracking-tight leading-[1.03]">
          <span className="block text-[var(--text-primary)]">Need something built?</span>
          <span className="block text-[var(--text-secondary)]">Let&apos;s make it happen.</span>
        </h2>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] font-mono text-xs uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                Tersalin! ({contactInfo.email})
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Salin Email: {contactInfo.email}
              </>
            )}
          </button>

          {contactInfo.socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors"
            >
              <span>{s.name}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
      </div>

      {/* 2-Column Interactive Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Contact Form */}
        <form
          onSubmit={handleSendForm}
          noValidate
          className="lg:col-span-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8 space-y-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[var(--text-primary)]">
              Direct Message
            </h3>
            <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent-gold)]">
              Fast Reply
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
                Nama *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="Nama lengkap Anda"
                className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:outline-none focus:border-[var(--accent-gold)]"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
                Email *
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="email@domain.com"
                className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:outline-none focus:border-[var(--accent-gold)]"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
              Pesan *
            </label>
            <textarea
              rows={4}
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              placeholder="Ceritakan proyek, timeline, atau ide kolaborasi Anda..."
              className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:outline-none focus:border-[var(--accent-gold)] resize-none"
            />
          </div>

          {formError && (
            <p className="font-mono text-xs text-rose-500" role="alert">
              {formError}
            </p>
          )}

          {formSuccess && (
            <p
              className="font-mono text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-4 py-2.5"
              role="status"
            >
              Pesan Anda berhasil terkirim! Terima kasih telah menghubungi.
            </p>
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            <Send className="w-4 h-4" />
            Kirim Pesan
          </button>
        </form>

        {/* Right Column: Interactive Guestbook Comments */}
        <div className="lg:col-span-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent-gold)]">
                Guestbook
              </span>
              <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[var(--text-primary)] mt-0.5">
                Kolom Komentar Pengunjung
              </h3>
            </div>
            <span className="px-3 py-1 rounded-full border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-secondary)]">
              {comments.length} Catatan
            </span>
          </div>

          <form onSubmit={handleAddComment} noValidate className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input
                type="text"
                value={commentForm.name}
                onChange={(e) => setCommentForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="Nama Anda *"
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:outline-none focus:border-[var(--accent-gold)]"
              />
              <input
                type="text"
                value={commentForm.role}
                onChange={(e) => setCommentForm((f) => ({ ...f, role: e.target.value }))}
                placeholder="Profesi / Instansi (opsional)"
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:outline-none focus:border-[var(--accent-gold)]"
              />
            </div>

            <textarea
              rows={3}
              value={commentForm.message}
              onChange={(e) => setCommentForm((f) => ({ ...f, message: e.target.value }))}
              placeholder="Tulis komentar, apresiasi, atau pesan singkat... *"
              className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:outline-none focus:border-[var(--accent-gold)] resize-none"
            />

            {commentError && (
              <p className="font-mono text-xs text-rose-500" role="alert">
                {commentError}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" />
              Kirim Komentar
            </button>
          </form>

          {/* Comments List */}
          <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
            {comments.map((item) => (
              <article
                key={item.id}
                className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center font-mono text-xs font-bold text-[var(--accent-gold)]">
                      {item.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)]">
                        <span>{item.name}</span>
                        <UserCheck className="w-3.5 h-3.5 text-emerald-500" />
                      </div>
                      <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                        {item.role}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] text-[var(--text-secondary)] shrink-0">
                    {item.createdAt}
                  </span>
                </div>

                <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.message}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

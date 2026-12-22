import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  GitBranch,
  Layers,
  ShieldCheck,
  X,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

function ProjectImageSlider({ images = [], title, className = '' }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Reset ke foto pertama jika daftar foto berubah (misal saat ganti proyek di modal)
  useEffect(() => {
    setCurrentIndex(0);
  }, [images]);

  const validImages = images.filter(Boolean);
  if (validImages.length === 0) return null;

  const prevSlide = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? validImages.length - 1 : prev - 1));
  };

  const nextSlide = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === validImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className={`relative w-full h-full overflow-hidden group/slider ${className}`}>
      <div
        className="flex w-full h-full transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {validImages.map((src, idx) => (
          <img
            key={`${src}-${idx}`}
            src={src}
            alt={`${title} - ${idx + 1}`}
            className="w-full h-full shrink-0 object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ))}
      </div>

      {validImages.length > 1 && (
        <>
          {/* Tombol Kiri */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Foto sebelumnya"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full bg-black/60 text-white hover:bg-black/85 transition-all opacity-100 sm:opacity-0 sm:group-hover/slider:opacity-100"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Tombol Kanan */}
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Foto berikutnya"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full bg-black/60 text-white hover:bg-black/85 transition-all opacity-100 sm:opacity-0 sm:group-hover/slider:opacity-100"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Indikator Titik (Dots) */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm">
            {validImages.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(idx);
                }}
                aria-label={`Lihat foto ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === currentIndex
                    ? 'w-5 bg-[#D4AF37]'
                    : 'w-1.5 bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function ProjectsCertificates({
  activeFilter,
  onFilterChange,
  initialSection = 'projects',
  onBackHome,
}) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [viewTab, setViewTab] = useState(initialSection);

  useEffect(() => {
    setViewTab(initialSection);
  }, [initialSection]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(portfolioData.projects.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (!activeFilter || activeFilter === 'All') return portfolioData.projects;
    return portfolioData.projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setSelectedCertificate(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (selectedProject || selectedCertificate) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject, selectedCertificate]);

  // Helper agar tetap kompatibel dengan project.image (tunggal) maupun project.images (array)
  const getProjectImages = (project) => {
    if (Array.isArray(project.images) && project.images.length > 0) {
      return project.images;
    }
    return project.image ? [project.image] : [];
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 md:py-14">
      {/* Dedicated Page Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[var(--border-subtle)]">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Kembali ke Portofolio
        </button>

        <div className="inline-flex items-center p-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60">
          <button
            type="button"
            onClick={() => setViewTab('projects')}
            className={`px-4 py-1.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all ${
              viewTab === 'projects'
                ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] font-semibold'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            Projects ({portfolioData.projects.length})
          </button>
          <button
            type="button"
            onClick={() => setViewTab('certificates')}
            className={`px-4 py-1.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all ${
              viewTab === 'certificates'
                ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] font-semibold'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            Certificates ({portfolioData.certificates.length})
          </button>
        </div>
      </div>

      {/* PROJECTS VIEW */}
      {viewTab === 'projects' && (
        <section id="projects" className="py-10 md:py-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--accent-gold)]">
                Selected Portfolio
              </span>
              <h2 className="font-serif font-bold text-4xl sm:text-5xl text-[var(--text-primary)] mt-2">
                Featured Projects
              </h2>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onFilterChange(cat)}
                    className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all ${
                      active
                        ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] font-semibold shadow-sm'
                        : 'border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className="group rounded-3xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-card)] backdrop-blur-sm hover:border-[var(--accent-gold)] transition-all duration-300 cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-black/10">
                  <ProjectImageSlider
                    images={getProjectImages(project)}
                    title={project.title}
                  />
                  <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_50px_rgba(0,0,0,1)]" />
                  <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-black/70 text-[#F4EFEA] font-mono text-[11px] uppercase tracking-wider">
                    {project.category}
                  </span>
                  <span className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-black/70 text-[#D4AF37] font-mono text-[11px]">
                    {project.year}
                  </span>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tools.slice(0, 3).map((tool) => (
                        <span
                          key={tool}
                          className="px-2.5 py-1 rounded-md border border-[var(--border-subtle)] font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] shrink-0">
                      Detail
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* CERTIFICATES VIEW */}
      {viewTab === 'certificates' && (
        <section id="certificates" className="py-10 md:py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--accent-gold)]">
                Credentials & Honors
              </span>
              <h2 className="font-serif font-bold text-4xl sm:text-5xl text-[var(--text-primary)] mt-2">
                Certificates
              </h2>
            </div>
            <p className="font-mono text-xs text-[var(--text-secondary)] uppercase tracking-wider flex items-center gap-2">
              <Award className="w-4 h-4 text-[var(--accent-gold)]" />
              Klik sertifikat untuk melihat ukuran penuh
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {portfolioData.certificates.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setSelectedCertificate(cert)}
                className="group text-left rounded-3xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent-gold)] transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-black/10">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className='absolute inset-0 pointer-events-none shadow-[inset_0_0_50px_rgba(0,0,0,1)]'></div>
                  <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F4EFEA] text-[#141414] font-mono text-xs font-semibold uppercase tracking-wider">
                      <Eye className="w-3.5 h-3.5" />
                      Preview
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--accent-gold)]">
                      <span>{cert.issuer}</span>
                      <span>{cert.year}</span>
                    </div>
                    <h3 className="font-serif font-bold text-xl text-[var(--text-primary)] mt-1.5 group-hover:text-[var(--accent-gold)] transition-colors">
                      {cert.title}
                    </h3>
                  </div>

                  <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                    ID: {cert.credentialId}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* PROJECT DETAIL MODAL */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/75 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[var(--bg-primary)] text-[var(--text-primary)] border border-[var(--border-subtle)] p-6 md:p-9 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 z-20 p-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 hover:bg-[var(--bg-elevated)] transition-colors"
              aria-label="Tutup modal proyek"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] mb-6 aspect-[16/10] bg-black/10">
              <ProjectImageSlider
                images={getProjectImages(selectedProject)}
                title={selectedProject.title}
              />
            </div>

            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[var(--accent-gold)]">
              <span>{selectedProject.category}</span>
              <span>•</span>
              <span>{selectedProject.year}</span>
            </div>

            <h3 className="font-serif font-bold text-3xl md:text-4xl mt-2">
              {selectedProject.title}
            </h3>

            <p className="mt-4 text-[var(--text-secondary)] leading-relaxed">
              {selectedProject.fullDescription}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-gold)] mb-1.5">
                  Challenge
                </h4>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {selectedProject.challenge}
                </p>
              </div>
              <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50">
                <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-500 mb-1.5">
                  Solution
                </h4>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {selectedProject.solution}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-2.5 flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 rounded-full border border-[var(--border-subtle)] font-mono text-xs"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap gap-3">
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] font-semibold text-xs uppercase tracking-wider"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Live Preview
              </a>
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border-subtle)] font-mono text-xs uppercase tracking-wider hover:border-[var(--accent-gold)]"
              >
                <GitBranch className="w-3.5 h-3.5" />
                Repository
              </a>
            </div>
          </div>
        </div>
      )}

      {/* CERTIFICATE LIGHTBOX MODAL */}
      {selectedCertificate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-sm"
          onClick={() => setSelectedCertificate(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[var(--bg-primary)] text-[var(--text-primary)] border border-[var(--border-subtle)] p-6 md:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCertificate(null)}
              className="absolute top-5 right-5 z-10 p-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:bg-[var(--bg-elevated)]"
              aria-label="Tutup lightbox sertifikat"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] mb-6">
              <img src={selectedCertificate.image} alt={selectedCertificate.title} className="w-full h-auto" />
            </div>

            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--accent-gold)]">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>
                    {selectedCertificate.issuer} • {selectedCertificate.year}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-2xl md:text-3xl mt-1.5">
                  {selectedCertificate.title}
                </h3>
                <p className="mt-2.5 text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
                  {selectedCertificate.description}
                </p>
              </div>

              <div className="shrink-0 px-4 py-2.5 rounded-2xl border border-[var(--border-subtle)] font-mono text-xs">
                <span className="block text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
                  Credential ID
                </span>
                <span className="text-[var(--accent-gold)] font-semibold">
                  {selectedCertificate.credentialId}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
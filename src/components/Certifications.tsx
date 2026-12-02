import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Eye, FileBadge2, ImagePlus, RotateCcw, X } from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/profile';
import { GlassCard } from './GlassCard';
import { SectionHeading } from './SectionHeading';

export const Certifications: React.FC = () => {
  const [uploadedCerts, setUploadedCerts] = useState<Record<string, string>>({});
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(null);
  const activeUploadIdRef = useRef<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    if (previewCert) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [previewCert]);

  const triggerUpload = (certId: string) => {
    activeUploadIdRef.current = certId;
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const targetId = activeUploadIdRef.current;
    if (!file || !targetId) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedCerts((prev) => ({
          ...prev,
          [targetId]: reader.result as string,
        }));
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const clearUpload = (certId: string) => {
    setUploadedCerts((prev) => {
      const next = { ...prev };
      delete next[certId];
      return next;
    });
  };

  const getCertImage = (cert: CertificationItem): string | undefined =>
    uploadedCerts[cert.id] ?? cert.defaultImage;

  return (
    <section id="certifications" className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified learning & coursework."
          subtitle="Structured technical credentials across Java, Python, machine learning, and full-stack software development."
        />

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="sr-only"
          aria-label="Upload certificate image preview"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {CERTIFICATIONS.map((cert, idx) => {
            const certImage = getCertImage(cert);
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <GlassCard
                  interactive
                  padding="md"
                  className="h-full flex flex-col justify-between gap-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                        <span className="text-[#B7C4D8] font-medium">{cert.issuer}</span>
                        <span aria-hidden="true">·</span>
                        <span>{cert.category}</span>
                      </div>

                      <h3 className="mt-2 font-display text-lg sm:text-xl font-semibold text-[#F5F5F7] tracking-tight leading-snug">
                        {cert.title}
                      </h3>
                    </div>

                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#B7C4D8] shrink-0">
                      <FileBadge2 className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Optional uploaded certificate thumbnail */}
                  {certImage && (
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/[0.1] bg-[#08090C] group text-left"
                      aria-label={`Inspect ${cert.title} certificate preview`}
                    >
                      <img
                        src={certImage}
                        alt={`${cert.title} certificate issued by ${cert.issuer}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#08090C]/70 via-transparent to-transparent" />
                    </button>
                  )}

                  <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F5F7] hover:text-white transition-colors whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#B7C4D8]" />
                      <span>{certImage ? 'Preview Certificate' : 'View Record'}</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => triggerUpload(cert.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#D4D4D8] hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.09] transition-colors whitespace-nowrap"
                      >
                        <ImagePlus className="w-3.5 h-3.5 text-[#B7C4D8]" />
                        <span>{certImage ? 'Replace Image' : 'Attach Preview'}</span>
                      </button>

                      {uploadedCerts[cert.id] && (
                        <button
                          type="button"
                          onClick={() => clearUpload(cert.id)}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-white/[0.08] transition-colors"
                          aria-label={`Remove uploaded image for ${cert.title}`}
                          title="Reset preview image"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card rounded-3xl w-full max-w-2xl overflow-hidden bg-[#111318]/95 border-white/15"
            >
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/[0.1]">
                <div>
                  <h3
                    id="cert-modal-title"
                    className="font-display text-base sm:text-lg font-semibold text-white"
                  >
                    {previewCert.title}
                  </h3>
                  <p className="text-xs text-[#A1A1AA]">
                    {previewCert.issuer} · {previewCert.category}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl text-[#A1A1AA] hover:text-white hover:bg-white/[0.08] transition-colors"
                  aria-label="Close certificate preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6">
                {getCertImage(previewCert) ? (
                  <div className="rounded-2xl overflow-hidden border border-white/[0.1] bg-[#08090C]">
                    <img
                      src={getCertImage(previewCert)}
                      alt={`${previewCert.title} certificate`}
                      referrerPolicy="no-referrer"
                      className="w-full max-h-[60vh] object-contain mx-auto"
                    />
                  </div>
                ) : (
                  <div className="rounded-2xl border border-white/[0.1] bg-[radial-gradient(circle_at_top,rgba(183,196,216,0.1),#08090C_72%)] p-8 sm:p-10 text-center">
                    <FileBadge2 className="w-9 h-9 text-[#B7C4D8] mx-auto" />
                    <p className="mt-4 font-display text-xl font-semibold text-white">
                      {previewCert.title}
                    </p>
                    <p className="mt-1.5 text-sm text-[#B7C4D8]">{previewCert.issuer}</p>
                    <p className="mt-4 text-xs text-[#A1A1AA] max-w-md mx-auto leading-relaxed">
                      Upload a local certificate image to preview it directly here, or configure
                      a static image path in <span className="font-mono text-[#D4D4D8]">src/data/profile.ts</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => triggerUpload(previewCert.id)}
                      className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-[#08090C] bg-[#F5F5F7] hover:bg-white transition-colors"
                    >
                      <ImagePlus className="w-3.5 h-3.5" />
                      <span>Upload Certificate Image</span>
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

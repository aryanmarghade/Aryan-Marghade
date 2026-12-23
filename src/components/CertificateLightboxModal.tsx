import { useEffect, useMemo, useRef } from 'react';
import { Award, Download, ExternalLink, X } from 'lucide-react';
import type { CertificationItem } from '../data/portfolioData';
import { buildCertificateSvgDataUrl } from '../utils/portfolioLogic';

interface CertificateLightboxModalProps {
  certificate: CertificationItem | null;
  onClose: () => void;
}

export function CertificateLightboxModal({
  certificate,
  onClose,
}: CertificateLightboxModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const svgDataUrl = useMemo(
    () => (certificate ? buildCertificateSvgDataUrl(certificate) : ''),
    [certificate]
  );

  const previewUrl = certificate?.imageUrl ?? svgDataUrl;
  const openUrl = certificate?.pdfUrl ?? certificate?.verifyUrl ?? '#';
  const downloadUrl = certificate?.pdfUrl ?? svgDataUrl;
  const downloadFilename = certificate
    ? certificate.pdfUrl
      ? `${certificate.id}-certificate.pdf`
      : `${certificate.id}-certificate.svg`
    : '';
  const hasPdf = Boolean(certificate?.pdfUrl);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (!certificate) {
      if (dialog.open) {
        dialog.close();
      }
      return;
    }

    if (!dialog.open) {
      dialog.showModal();
    }
    document.body.classList.add('no-scroll');

    return () => {
      document.body.classList.remove('no-scroll');
    };
  }, [certificate]);

  return (
    <dialog
      ref={dialogRef}
      data-testid="certificate-lightbox-dialog"
      aria-labelledby="certificate-lightbox-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      className="constellation-dialog w-[min(94vw,860px)]"
    >
      {certificate && (
        <div className="flex max-h-[90vh] flex-col overflow-clip rounded-2xl border border-[var(--accent-border)] bg-[var(--bg-surface-solid)] shadow-2xl">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[var(--divider)] px-6 py-4 sm:px-7">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                <Award className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[var(--accent)] uppercase">
                  {certificate.category} · {certificate.issued}
                </p>
                <h2
                  id="certificate-lightbox-title"
                  className="mt-0.5 font-display text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl"
                >
                  {certificate.title}
                </h2>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  {certificate.issuer} · ID: {certificate.credentialId}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              data-testid="cert-lightbox-close-btn"
              aria-label="Close certificate lightbox"
              className="btn-surface inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Certificate Image Preview */}
          <div className="overflow-y-auto px-6 py-5 sm:px-7">
            <div
              className={`overflow-hidden rounded-xl border border-[var(--divider)] ${
                certificate.imageUrl ? 'bg-white' : 'bg-[#09090B]'
              }`}
            >
              <img
                src={previewUrl}
                alt={`Full preview of ${certificate.title} certificate`}
                className="h-auto w-full object-contain"
              />
            </div>

            <p className="mt-4 text-sm text-[var(--text-secondary)] leading-relaxed">
              {certificate.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {certificate.skills.map((skill) => (
                <span
                  key={skill}
                  className="tech-pill rounded-full px-3 py-1 font-mono text-xs font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--divider)] bg-[var(--bg-secondary)] px-6 py-4 sm:px-7">
            <a
              href={openUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="cert-open-new-tab-link"
              className="btn-surface inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase"
            >
              <ExternalLink className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>{hasPdf ? 'Open PDF' : 'Open in New Tab'}</span>
            </a>

            <a
              href={downloadUrl}
              download={downloadFilename}
              data-testid="cert-download-link"
              className="btn-accent inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{hasPdf ? 'Download PDF' : 'Download'}</span>
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}

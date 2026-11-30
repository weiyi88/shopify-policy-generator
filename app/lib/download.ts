// ─── Download Utilities ───────────────────────────────────────────────────────
// All download formats are handled entirely client-side — no server round-trips.
// This keeps the app fully compatible with Edge Runtime / Cloudflare Pages.

import { jsPDF } from 'jspdf';

export type DownloadFormat = 'html' | 'txt' | 'pdf';

export type PolicyFileType = 'privacy' | 'refund' | 'tos';

export const FILE_NAMES: Record<PolicyFileType, string> = {
  privacy: 'privacy-policy',
  refund: 'refund-policy',
  tos: 'terms-of-service',
};

// ── HTML ───────────────────────────────────────────────────────────────────────

export function downloadAsHtml(html: string, type: PolicyFileType): void {
  const doc = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>${FILE_NAMES[type]}</title></head><body>${html}</body></html>`;
  triggerDownload(doc, `${FILE_NAMES[type]}.html`, 'text/html');
}

// ── Plain Text ─────────────────────────────────────────────────────────────────

export function downloadAsTxt(html: string, type: PolicyFileType): void {
  const text = html
    .replace(/<[^>]+>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  triggerDownload(text, `${FILE_NAMES[type]}.txt`, 'text/plain');
}

// ── PDF (client-side via jsPDF) ────────────────────────────────────────────────
// Strips HTML, formats into A4 pages with proper margins and line wrapping.

export function downloadAsPdf(html: string, type: PolicyFileType): void {
  const plainText = html
    .replace(/<h1[^>]*>/gi, '\n\n### ')
    .replace(/<h2[^>]*>/gi, '\n\n## ')
    .replace(/<h3[^>]*>/gi, '\n\n# ')
    .replace(/<\/h[123]>/gi, '\n')
    .replace(/<li[^>]*>/gi, '  • ')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const maxWidth = pageWidth - margin * 2;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);

  const lines = doc.splitTextToSize(plainText, maxWidth);
  let y = margin;

  for (const line of lines) {
    // Detect heading lines for bold styling
    const isH2 = line.startsWith('## ');
    const isH3 = line.startsWith('# ');
    const isH1 = line.startsWith('### ');
    const isHeading = isH1 || isH2 || isH3;

    if (isHeading) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(isH1 ? 16 : isH2 ? 13 : 11);
    } else {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
    }

    const displayLine = isHeading ? line.replace(/^#{1,3}\s+/, '') : line;
    const lineHeight = doc.getLineHeight() / doc.internal.scaleFactor;

    if (y + lineHeight > doc.internal.pageSize.getHeight() - margin) {
      doc.addPage();
      y = margin;
    }

    doc.text(displayLine, margin, y);
    y += lineHeight + (isHeading ? 2 : 0);
  }

  doc.save(`${FILE_NAMES[type]}.pdf`);
}

// ── Shared blob download ───────────────────────────────────────────────────────

function triggerDownload(content: string, filename: string, mime: string): void {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

import { jsPDF } from 'jspdf';
import { MaterialItem } from '../types';

export function generateMaterialPDF(material: MaterialItem, clientEmail?: string, clientName?: string) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - (margin * 2);

  // --- PAGE 1: COVER ---
  // Top running header
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text('MÉTODO MANJARO NATURAL', margin, 18);
  doc.text(material.badge || 'MATERIAL OFICIAL', pageWidth - margin, 18, { align: 'right' });

  // Main Teal Hero Banner Box
  const tealR = 0, tealG = 90, tealB = 76; // #005A4C
  doc.setFillColor(tealR, tealG, tealB);
  doc.rect(margin, 40, contentWidth, 55, 'F');

  // Hero Box Text
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('M É T O D O   N A T U R A L   ·   2 5   D I A S', pageWidth / 2, 53, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  const coverTitle = material.title.replace('Método Manjaro Natural:', '').replace('Bônus 01:', '').replace('Bônus 02:', '').replace('Bônus 03:', '').trim().toUpperCase();
  doc.text(coverTitle, pageWidth / 2, 66, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  const subUpper = material.subtitle.toUpperCase();
  const subLines = doc.splitTextToSize(subUpper, contentWidth - 10);
  doc.text(subLines, pageWidth / 2, 78, { align: 'center' });

  // 3 Pills Bar
  const pillY = 104;
  doc.setFillColor(240, 253, 244); // light mint
  doc.rect(margin, pillY, contentWidth, 10, 'F');

  doc.setTextColor(tealR, tealG, tealB);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(`${material.pagesOrDuration.toUpperCase()}`, margin + 15, pillY + 6.5);
  doc.text(`${material.type.toUpperCase()}`, pageWidth / 2, pillY + 6.5, { align: 'center' });
  doc.text('100% NATURAL', pageWidth - margin - 15, pillY + 6.5, { align: 'right' });

  // Tagline
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(9.5);
  const introText = doc.splitTextToSize(
    'Seu passo a passo, fase por fase, para destravar hábitos mais leves e sustentáveis — sem remédios, sem fórmulas mágicas.',
    contentWidth - 10
  );
  doc.text(introText, pageWidth / 2, 130, { align: 'center' });

  // Member license box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, 200, contentWidth, 22, 2, 2, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('DOCUMENTO OFICIAL DO ALUNO', margin + 6, 208);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  const memberLine = clientEmail 
    ? `Licenciado nominalmente para: ${clientName || 'Membro VIP'} (${clientEmail})`
    : 'Acesso VIP Liberado através da Central de Membros';
  doc.text(memberLine, margin + 6, 215);

  // --- CONTENT PAGES ---
  if (material.chapters && material.chapters.length > 0) {
    doc.addPage();
    let currentY = 28;

    material.chapters.forEach((ch, idx) => {
      // Header for chapter
      if (currentY > pageHeight - 50) {
        doc.addPage();
        currentY = 28;
      }

      // Title bar with teal accent
      doc.setFillColor(tealR, tealG, tealB);
      doc.rect(margin, currentY, 4, 10, 'F');

      doc.setTextColor(tealR, tealG, tealB);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.text(ch.title, margin + 8, currentY + 7);
      currentY += 16;

      // Body text
      doc.setTextColor(30, 41, 59); // slate-800
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);

      const paragraphs = ch.content.split('\n');
      paragraphs.forEach((p) => {
        const trimmed = p.trim();
        if (!trimmed) {
          currentY += 3;
          return;
        }

        // Special Callout boxes
        if (trimmed.startsWith('IMPORTANTE') || trimmed.startsWith('ATENÇÃO')) {
          if (currentY > pageHeight - 45) {
            doc.addPage();
            currentY = 28;
          }
          doc.setFillColor(254, 242, 242); // red-50
          doc.setDrawColor(239, 68, 68);
          doc.setLineWidth(0.5);
          doc.rect(margin, currentY, contentWidth, 18, 'FD');

          doc.setTextColor(185, 28, 28);
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(8.5);
          doc.text(trimmed, margin + 4, currentY + 6);
          currentY += 22;
          return;
        }

        if (trimmed.startsWith('DICA') || trimmed.startsWith('LEMBRE-SE')) {
          if (currentY > pageHeight - 40) {
            doc.addPage();
            currentY = 28;
          }
          doc.setFillColor(240, 253, 244); // mint-50
          doc.setDrawColor(16, 185, 129);
          doc.rect(margin, currentY, contentWidth, 16, 'FD');

          doc.setTextColor(tealR, tealG, tealB);
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(8.5);
          doc.text(trimmed, margin + 4, currentY + 6);
          currentY += 20;
          return;
        }

        const lines = doc.splitTextToSize(trimmed, contentWidth);
        if (currentY + (lines.length * 5) > pageHeight - 25) {
          doc.addPage();
          currentY = 28;
        }

        if (trimmed.startsWith('•') || trimmed.startsWith('-') || /^\d+\./.test(trimmed)) {
          doc.setFont('helvetica', 'bold');
        } else {
          doc.setFont('helvetica', 'normal');
        }

        doc.setTextColor(30, 41, 59);
        doc.setFontSize(9);
        doc.text(lines, margin, currentY);
        currentY += (lines.length * 4.8) + 2;
      });

      currentY += 6;
    });
  }

  // --- FOOTER AND PAGE NUMBERS (— X —) ---
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    
    // Top running header on content pages
    if (i > 1) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(148, 163, 184);
      doc.text('MÉTODO MANJARO NATURAL', margin, 14);
      doc.text(material.badge || 'ACESSO OFICIAL', pageWidth - margin, 14, { align: 'right' });
      doc.setDrawColor(241, 245, 249);
      doc.line(margin, 17, pageWidth - margin, 17);
    }

    // Bottom page number
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.setFont('helvetica', 'normal');
    doc.text(`— ${i} —`, pageWidth / 2, pageHeight - 12, { align: 'center' });
  }

  // Filename
  const safeFilename = `${material.title.toLowerCase().replace(/[^a-z0-9]/g, '_').substring(0, 30)}_metodo_manjaro.pdf`;
  doc.save(safeFilename);
}

import jsPDF from "jspdf";
import { PROTOCOL_METADATA, PROTOCOL_SECTIONS, MANDATORY_LEDGERS } from "../data/protocolData";

export function generateInstitutionalPdf(): jsPDF {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 14;
  const contentWidth = pageWidth - marginX * 2;
  let currentY = 18;

  function renderHeader(pageNumber: number, totalPagesEstimate: number) {
    doc.setFillColor(15, 23, 42); // slate-900
    doc.rect(marginX, 8, contentWidth, 0.4, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    doc.setTextColor(100, 116, 139); // slate-500
    doc.text("SRBMPR INSTITUTIONAL EXECUTION PROTOCOL", marginX, 6.5);

    const rightText = `DOC ID: ${PROTOCOL_METADATA.documentId} | v${PROTOCOL_METADATA.version}`;
    doc.text(rightText, pageWidth - marginX - doc.getTextWidth(rightText), 6.5);
  }

  function renderFooter(pageNumber: number) {
    doc.setFillColor(203, 213, 225); // slate-300
    doc.rect(marginX, pageHeight - 12, contentWidth, 0.4, "F");

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(100, 116, 139);
    doc.text("CONFIDENTIAL & PROPRIETARY — STRICTLY QUANTITATIVE EXECUTION DESK", marginX, pageHeight - 8);

    const pageStr = `Page ${pageNumber}`;
    doc.text(pageStr, pageWidth - marginX - doc.getTextWidth(pageStr), pageHeight - 8);
  }

  function checkPageBreak(requiredHeight: number): void {
    if (currentY + requiredHeight > pageHeight - 16) {
      doc.addPage();
      currentY = 16;
    }
  }

  // --- COVER / HEADER TITLE BLOCK ---
  // Background title box
  doc.setFillColor(15, 23, 42); // slate-900
  doc.roundedRect(marginX, currentY, contentWidth, 54, 2, 2, "F");

  // Status Badge
  doc.setFillColor(245, 158, 11); // amber-500
  doc.roundedRect(marginX + 6, currentY + 6, 86, 5.5, 1, 1, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7);
  doc.setTextColor(15, 23, 42);
  doc.text("STATUS: FROZEN PRINCIPLES — NUMERICAL RULES PENDING", marginX + 8, currentY + 10);

  // Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text(PROTOCOL_METADATA.title, marginX + 6, currentY + 22);

  // Subtitle
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(203, 213, 225);
  const splitSub = doc.splitTextToSize(PROTOCOL_METADATA.subtitle, contentWidth - 12);
  doc.text(splitSub, marginX + 6, currentY + 29);

  // Metadata ribbon
  doc.setFillColor(30, 41, 59);
  doc.rect(marginX + 6, currentY + 41, contentWidth - 12, 8, "F");
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  const metaText = `DATE: ${PROTOCOL_METADATA.date}   |   VERSION: ${PROTOCOL_METADATA.version}   |   AUDIENCE: Quantitative Engine / Backtest Gate`;
  doc.text(metaText, marginX + 9, currentY + 46.5);

  currentY += 60;

  // --- CORE PRINCIPLE CALLOUT ---
  checkPageBreak(30);
  doc.setFillColor(254, 242, 242); // red-50
  doc.setDrawColor(239, 68, 68); // red-500
  doc.setLineWidth(0.8);
  doc.rect(marginX, currentY, contentWidth, 24, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(185, 28, 28);
  doc.text("CORE PROTOCOL INVARIANTS (MANDATORY & UNCOMPROMISING)", marginX + 5, currentY + 5.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(51, 65, 85);
  PROTOCOL_METADATA.corePrinciple.forEach((p, idx) => {
    doc.text(`•  ${p}`, marginX + 5, currentY + 10.5 + idx * 4);
  });

  currentY += 28;

  // --- SECTIONS ITERATION ---
  PROTOCOL_SECTIONS.forEach((sec) => {
    checkPageBreak(25);

    // Section Header Bar
    doc.setFillColor(241, 245, 249); // slate-100
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.3);
    doc.rect(marginX, currentY, contentWidth, 7, "FD");

    doc.setFillColor(15, 23, 42); // dark pill for section number
    doc.rect(marginX, currentY, 26, 7, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(255, 255, 255);
    doc.text(`SECTION ${sec.id}`, marginX + 3, currentY + 4.8);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(15, 23, 42);
    doc.text(sec.title, marginX + 30, currentY + 4.8);

    currentY += 10;

    // Summary line
    doc.setFont("helvetica", "italic");
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(sec.summary, marginX + 2, currentY);
    currentY += 5;

    // Subsections
    sec.subsections?.forEach((sub) => {
      checkPageBreak(18);

      if (sub.subtitle) {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(30, 41, 59);
        doc.text(sub.subtitle, marginX + 2, currentY);
        currentY += 4.5;
      }

      if (sub.content) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.5);
        doc.setTextColor(51, 65, 85);
        sub.content.forEach((line) => {
          checkPageBreak(10);
          const splitLine = doc.splitTextToSize(line, contentWidth - 4);
          doc.text(splitLine, marginX + 2, currentY);
          currentY += splitLine.length * 3.8;
        });
      }

      if (sub.equations && sub.equations.length > 0) {
        checkPageBreak(sub.equations.length * 7 + 4);
        doc.setFillColor(248, 250, 252);
        doc.setDrawColor(226, 232, 240);
        doc.rect(marginX + 2, currentY, contentWidth - 4, sub.equations.length * 6 + 3, "FD");

        doc.setFont("courier", "bold");
        doc.setFontSize(7.5);
        doc.setTextColor(30, 41, 59);
        sub.equations.forEach((eq, eqIdx) => {
          doc.text(eq, marginX + 6, currentY + 4.5 + eqIdx * 5.5);
        });
        currentY += sub.equations.length * 6 + 5;
      }

      if (sub.rules && sub.rules.length > 0) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.5);
        sub.rules.forEach((rule) => {
          checkPageBreak(6);
          doc.setTextColor(15, 23, 42);
          const ruleLines = doc.splitTextToSize(`[•] ${rule}`, contentWidth - 6);
          doc.text(ruleLines, marginX + 4, currentY);
          currentY += ruleLines.length * 3.6;
        });
        currentY += 1.5;
      }

      if (sub.forbidden && sub.forbidden.length > 0) {
        checkPageBreak(sub.forbidden.length * 4.5 + 4);
        doc.setFillColor(254, 242, 242);
        doc.setDrawColor(252, 165, 165);
        doc.rect(marginX + 2, currentY, contentWidth - 4, sub.forbidden.length * 4.2 + 4, "FD");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(7);
        doc.setTextColor(185, 28, 28);
        doc.text("FORBIDDEN LEGACY MECHANISMS:", marginX + 4, currentY + 3.5);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(7);
        doc.setTextColor(153, 27, 27);
        sub.forbidden.forEach((f, fIdx) => {
          doc.text(`✕ ${f}`, marginX + 5, currentY + 7 + fIdx * 3.8);
        });
        currentY += sub.forbidden.length * 4.2 + 6;
      }

      if (sub.options && sub.options.length > 0) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.5);
        sub.options.forEach((opt) => {
          checkPageBreak(5);
          doc.setTextColor(100, 116, 139);
          const optLines = doc.splitTextToSize(`  - ${opt}`, contentWidth - 6);
          doc.text(optLines, marginX + 4, currentY);
          currentY += optLines.length * 3.6;
        });
      }

      if (sub.notes) {
        checkPageBreak(8);
        doc.setFont("helvetica", "italic");
        doc.setFontSize(7);
        doc.setTextColor(180, 83, 9);
        const noteLines = doc.splitTextToSize(`NOTE: ${sub.notes}`, contentWidth - 6);
        doc.text(noteLines, marginX + 4, currentY);
        currentY += noteLines.length * 3.5 + 1;
      }

      currentY += 2;
    });

    currentY += 4;
  });

  // --- SECTION 14 LEDGERS SUMMARY TABLE ---
  checkPageBreak(40);
  doc.setFillColor(15, 23, 42);
  doc.rect(marginX, currentY, contentWidth, 6, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(255, 255, 255);
  doc.text("APPENDIX A — SUMMARY OF THE 17 MANDATORY EXECUTION LEDGERS", marginX + 4, currentY + 4.2);
  currentY += 8;

  MANDATORY_LEDGERS.forEach((lg, idx) => {
    checkPageBreak(8);
    const isEven = idx % 2 === 0;
    doc.setFillColor(isEven ? 248 : 255, isEven ? 250 : 255, isEven ? 252 : 255);
    doc.rect(marginX, currentY, contentWidth, 6.5, "F");

    doc.setFont("courier", "bold");
    doc.setFontSize(6.8);
    doc.setTextColor(30, 41, 59);
    doc.text(lg.fileName, marginX + 2, currentY + 4.2);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.8);
    doc.setTextColor(71, 85, 105);
    const shortDesc = doc.splitTextToSize(lg.description, contentWidth - 58);
    doc.text(shortDesc[0] || "", marginX + 54, currentY + 4.2);

    currentY += 6.5;
  });

  // --- APPENDIX B: TOP 3 ASSETS PERFORMANCE METRICS ---
  checkPageBreak(42);
  currentY += 4;
  doc.setFillColor(15, 23, 42);
  doc.rect(marginX, currentY, contentWidth, 6, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(255, 255, 255);
  doc.text("APPENDIX B — TOP 3 ASSETS (BTC, ZEC, GOLD) PERFORMANCE METRICS SUMMARY", marginX + 4, currentY + 4.2);
  currentY += 8;

  const perfMetrics = [
    { asset: "BTC (Bitcoin)", dailyGrowth: "+48.20%", lots: "100 Units", status: "1:1 Micro Compounding Active", classType: "SIMULATED_RESEARCH_VALUE" },
    { asset: "ZEC (Zcash)", dailyGrowth: "+36.50%", lots: "100 Units", status: "1:1 Micro Compounding Active", classType: "SIMULATED_RESEARCH_VALUE" },
    { asset: "GOLD (XAUUSD)", dailyGrowth: "+52.40%", lots: "100 Lots", status: "100 Lots Parity Active", classType: "SIMULATED_RESEARCH_VALUE" },
  ];

  perfMetrics.forEach((pm, idx) => {
    checkPageBreak(8);
    const isEven = idx % 2 === 0;
    doc.setFillColor(isEven ? 248 : 255, isEven ? 250 : 255, isEven ? 252 : 255);
    doc.rect(marginX, currentY, contentWidth, 6.5, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    doc.setTextColor(30, 41, 59);
    doc.text(pm.asset, marginX + 2, currentY + 4.2);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(16, 185, 129);
    doc.text(`Daily Growth: ${pm.dailyGrowth}`, marginX + 44, currentY + 4.2);

    doc.setTextColor(71, 85, 105);
    doc.text(`Size: ${pm.lots}`, marginX + 85, currentY + 4.2);

    doc.setFont("courier", "bold");
    doc.setFontSize(6.5);
    doc.setTextColor(180, 83, 9);
    doc.text(pm.classType, marginX + 118, currentY + 4.2);

    currentY += 6.5;
  });

  currentY += 2;

  // --- INSTITUTIONAL SIGN-OFF & GOVERNANCE BLOCK ---
  checkPageBreak(38);
  currentY += 4;
  doc.setFillColor(241, 245, 249);
  doc.setDrawColor(148, 163, 184);
  doc.rect(marginX, currentY, contentWidth, 32, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(15, 23, 42);
  doc.text("QUANTITATIVE GOVERNANCE SIGN-OFF & CERTIFICATION", marginX + 4, currentY + 5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor(71, 85, 105);
  doc.text("Protocol Hash: " + PROTOCOL_METADATA.hash, marginX + 4, currentY + 10);
  doc.text("Deterministic Pre-Flight Gate Status: BLOCKED — NUMERICAL_MECHANISM_RULES_NOT_FROZEN", marginX + 4, currentY + 14);
  doc.text("Sign-off Requirement: Quantitative Portfolio Manager, Execution Lead, Risk Committee", marginX + 4, currentY + 18);
  doc.text("Execution engine must reject any dataset or backtest where frozen_rules.yaml is absent.", marginX + 4, currentY + 22);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(185, 28, 28);
  doc.text("WHO VALIDATES THE VALIDATOR?  //  END OF PROTOCOL", marginX + 4, currentY + 27);

  // Apply running header and footer to ALL pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    renderHeader(i, totalPages);
    renderFooter(i);
  }

  return doc;
}

export function downloadInstitutionalPdf(): void {
  const doc = generateInstitutionalPdf();
  doc.save("SRBMPR-1-Second-Algorithm-Execution-Protocol-v1.0.pdf");
}

import type { PdfTaskCategory, PdfToolItem } from "@/types/directory";

export const PDF_TASK_CATEGORIES: PdfTaskCategory[] = [
  "Merge PDF",
  "Split PDF",
  "Compress PDF",
  "PDF to Word",
  "PDF to Image",
  "Images to PDF",
  "Rotate PDF",
  "Extract Pages",
];

export const PDF_TOOLS: PdfToolItem[] = [
  {
    slug: "stirling-pdf-merge",
    name: "Stirling-PDF (Merge Workflow)",
    taskCategory: "Merge PDF",
    shortDescription:
      "Self-hostable open-source web utility for combining multiple PDF files in a custom page order.",
    overview:
      "Stirling-PDF is a widely used open-source PDF toolkit that can run locally via Docker or desktop builds. For teams handling sensitive contracts or financial statements, its merge workflow avoids uploading documents to external servers.",
    processingMode: "Browser-local",
    websiteUrl: "https://www.stirlingpdf.com",
    features: [
      "Drag-and-drop file ordering before merging documents",
      "Preserves bookmarks and embedded hyperlinks where supported",
      "Can be deployed privately on local hardware via Docker",
    ],
    pros: [
      "Strong privacy when self-hosted locally",
      "No arbitrary daily file-count paywalls",
    ],
    cons: [
      "Self-hosting requires basic local setup or Docker installation",
    ],
    faqs: [
      {
        question: "Does miul_tech process my PDF files directly?",
        answer:
          "No. miul_tech is an informational directory only. Clicking Visit Tool takes you to the official provider website or documentation.",
      },
    ],
    relatedSlugs: ["bento-pdf-split", "smallpdf-compress", "pdfgear-extract"],
    isSampleData: true,
  },
  {
    slug: "bento-pdf-split",
    name: "PDF24 Tools (Split PDF)",
    taskCategory: "Split PDF",
    shortDescription:
      "Free web and Windows desktop utility for breaking multi-page PDFs into individual files or ranges.",
    overview:
      "PDF24 provides both an accessible browser interface and an offline Windows desktop creator for splitting large reports into separate chapters or single-page documents.",
    processingMode: "Desktop & Web",
    websiteUrl: "https://tools.pdf24.org/en/split-pdf",
    features: [
      "Split by fixed page intervals or custom page ranges",
      "Visual page thumbnails for selecting split points",
      "Offline Windows desktop edition available for confidential documents",
    ],
    pros: [
      "Offline desktop version keeps private files on your computer",
      "No forced account registration for basic splits",
    ],
    cons: [
      "Desktop installer is Windows-only; macOS/Linux users use the web version",
    ],
    faqs: [
      {
        question: "Is the web tool safe for confidential tax or medical PDFs?",
        answer:
          "For highly sensitive documents, prefer offline desktop utilities or self-hosted local tools over cloud uploads.",
      },
    ],
    relatedSlugs: ["stirling-pdf-merge", "pdfgear-extract", "ilovepdf-rotate"],
    isSampleData: true,
  },
  {
    slug: "smallpdf-compress",
    name: "Smallpdf (Compress PDF)",
    taskCategory: "Compress PDF",
    shortDescription:
      "Streamlined online compressor for shrinking oversized scanned PDFs for email and portal uploads.",
    overview:
      "Smallpdf offers a clean web interface for reducing PDF file sizes so applications, resumes, and slide decks fit strict upload limits without visibly degrading text.",
    processingMode: "Cloud upload",
    websiteUrl: "https://smallpdf.com/compress-pdf",
    features: [
      "Basic and strong compression presets balancing size vs image sharpness",
      "Direct browser workflow on mobile and desktop",
      "TLS-encrypted file transfers with timed server deletion policies",
    ],
    pros: [
      "Very quick interface for occasional non-sensitive documents",
      "Clean mobile web usability",
    ],
    cons: [
      "Strong compression and batch uploads require a paid subscription",
      "Uploads files to remote cloud servers",
    ],
    faqs: [
      {
        question: "How much smaller can a PDF get?",
        answer:
          "Image-heavy or scanned PDFs often shrink dramatically, whereas text-only vector PDFs have smaller compression gains.",
      },
    ],
    relatedSlugs: ["adobe-acrobat-pdf-to-word", "stirling-pdf-merge", "ilovepdf-pdf-to-image"],
    isSampleData: true,
  },
  {
    slug: "adobe-acrobat-pdf-to-word",
    name: "Adobe Acrobat Online (PDF to Word)",
    taskCategory: "PDF to Word",
    shortDescription:
      "High-fidelity converter for turning formatted PDF reports into editable DOCX documents.",
    overview:
      "Adobe's online PDF-to-Word utility excels at preserving multi-column layouts, tables, and embedded fonts when converting finalized PDFs back into editable Word documents.",
    processingMode: "Cloud upload",
    websiteUrl: "https://www.adobe.com/acrobat/online/pdf-to-word.html",
    features: [
      "Strong table and column layout retention during DOCX conversion",
      "Integrated OCR support for scanned document pages on paid plans",
      "Reliable font matching across standard business templates",
    ],
    pros: [
      "Industry-benchmark layout accuracy on complex reports",
    ],
    cons: [
      "Requires sign-in to download converted files on many flows",
      "Subscription pricing is steep for occasional personal tasks",
    ],
    faqs: [
      {
        question: "Will converted Word files look identical to the PDF?",
        answer:
          "Clean digital PDFs convert very closely, though heavily stylized brochures or scans may still need minor spacing adjustments.",
      },
    ],
    relatedSlugs: ["smallpdf-compress", "ilovepdf-pdf-to-image", "pdfgear-extract"],
    isSampleData: true,
  },
  {
    slug: "ilovepdf-pdf-to-image",
    name: "iLovePDF (PDF to JPG / PNG)",
    taskCategory: "PDF to Image",
    shortDescription:
      "Fast web utility for exporting PDF pages as shareable high-resolution JPG images.",
    overview:
      "iLovePDF converts individual pages or extracted embedded graphics from a PDF into standard image files ready for slide decks, CMS uploads, or quick mobile previews.",
    processingMode: "Cloud upload",
    websiteUrl: "https://www.ilovepdf.com/pdf_to_jpg",
    features: [
      "Convert entire pages or extract embedded images separately",
      "Simple quality selector before downloading ZIP archive",
      "Works smoothly across mobile and desktop browsers",
    ],
    pros: [
      "Fast, predictable conversion with minimal setup",
    ],
    cons: [
      "Cloud-hosted processing; avoid uploading sensitive IDs or contracts",
    ],
    faqs: [
      {
        question: "Does converting PDF to JPG preserve selectable text?",
        answer:
          "No. Exporting to JPG or PNG rasterizes the page into pixels for visual sharing.",
      },
    ],
    relatedSlugs: ["canva-images-to-pdf", "smallpdf-compress", "ilovepdf-rotate"],
    isSampleData: true,
  },
  {
    slug: "canva-images-to-pdf",
    name: "PDF24 (Images to PDF)",
    taskCategory: "Images to PDF",
    shortDescription:
      "Combine JPG, PNG, and scanned receipts into a single properly oriented PDF document.",
    overview:
      "PDF24's Images-to-PDF utility lets you reorder photos, choose page margins and paper sizes (A4 or US Letter), and generate a clean multi-page PDF without watermarks.",
    processingMode: "Desktop & Web",
    websiteUrl: "https://tools.pdf24.org/en/images-to-pdf",
    features: [
      "Supports JPG, PNG, BMP, and WebP inputs",
      "Adjustable page size, orientation, and margin controls",
      "Drag-and-drop sequence ordering before export",
    ],
    pros: [
      "Clean output without promotional watermarks",
      "Desktop option available for local receipt archiving",
    ],
    cons: [
      "Web interface includes display ads on the provider site",
    ],
    faqs: [
      {
        question: "Can I mix portrait and landscape images in one PDF?",
        answer:
          "Yes. Most converters allow automatic orientation per page or standardized A4/Letter framing.",
      },
    ],
    relatedSlugs: ["ilovepdf-pdf-to-image", "stirling-pdf-merge", "ilovepdf-rotate"],
    isSampleData: true,
  },
  {
    slug: "ilovepdf-rotate",
    name: "PDFcandy / iLovePDF (Rotate PDF)",
    taskCategory: "Rotate PDF",
    shortDescription:
      "Fix sideways scanned pages by rotating individual pages or entire PDFs permanently.",
    overview:
      "When document scanners capture pages upside-down or sideways, a PDF rotation tool updates the permanent page orientation metadata rather than just rotating your screen view temporarily.",
    processingMode: "Cloud upload",
    websiteUrl: "https://www.ilovepdf.com/rotate_pdf",
    features: [
      "Rotate all pages or specific thumbnails left or right by 90 degrees",
      "Saves permanent orientation into the downloaded PDF file",
      "Quick preview before finalizing export",
    ],
    pros: [
      "Fixes orientation permanently in under 30 seconds",
    ],
    cons: [
      "For private scans, built-in OS tools like macOS Preview or local Stirling-PDF are safer",
    ],
    faqs: [
      {
        question: "Can I rotate PDFs without uploading them online?",
        answer:
          "Yes. Built-in tools such as macOS Preview or open-source Stirling-PDF rotate pages locally on your device.",
      },
    ],
    relatedSlugs: ["pdfgear-extract", "bento-pdf-split", "stirling-pdf-merge"],
    isSampleData: true,
  },
  {
    slug: "pdfgear-extract",
    name: "PDFgear (Extract Pages)",
    taskCategory: "Extract Pages",
    shortDescription:
      "Desktop and web PDF utility for pulling specific page ranges out into a clean standalone PDF.",
    overview:
      "PDFgear lets users select exact pages or ranges from a lengthy manual or invoice bundle and save them as a clean new PDF without modifying the source document.",
    processingMode: "Desktop & Web",
    websiteUrl: "https://www.pdfgear.com/extract-pdf-pages/",
    features: [
      "Visual grid selector for picking non-contiguous pages (e.g. 2, 5-8, 14)",
      "Offline desktop apps keep private files off cloud servers",
      "Preserves original vector text and embedded links",
    ],
    pros: [
      "Available natively on Windows, macOS, and iOS for offline page extraction",
      "No watermark on exported pages",
    ],
    cons: [
      "Proprietary software; check privacy policy if using AI chat features inside the desktop app",
    ],
    faqs: [
      {
        question: "Does extracting pages delete them from my original PDF?",
        answer:
          "No. Extracting creates a new file containing only your selected pages while leaving the original untouched.",
      },
    ],
    relatedSlugs: ["bento-pdf-split", "stirling-pdf-merge", "ilovepdf-rotate"],
    isSampleData: true,
  },
];

export function getPdfToolBySlug(slug: string): PdfToolItem | undefined {
  return PDF_TOOLS.find((item) => item.slug === slug);
}

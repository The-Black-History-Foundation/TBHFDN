"use client";
import { useState, useEffect } from "react";
import { FaDownload, FaExternalLinkAlt } from "react-icons/fa";

interface PDFViewerProps {
  pdfPath: string;
  pdfName?: string;
  /** Shown on viewports below md when embed is hidden. */
  mobileHint?: string;
  /** Download / open links above the viewer (all screen sizes). */
  showActionLinks?: boolean;
  downloadButtonClassName?: string;
  openLinkLabel?: string;
}

const defaultMobileHint =
  "For the best experience with our pitch document on mobile devices, we recommend downloading it.";

const defaultDownloadButtonClassName =
  "flex items-center justify-center gap-2 bg-[var(--primary)] text-white py-3 px-6 rounded-lg shadow-md font-medium hover:opacity-90 hover:text-white/60 transition-all active:scale-95 w-full sm:w-auto";

function PdfActionLinks({
  pdfPath,
  pdfName,
  className = "",
  downloadButtonClassName = defaultDownloadButtonClassName,
  openLinkLabel = "Open in New Tab",
}: {
  pdfPath: string;
  pdfName: string;
  className?: string;
  downloadButtonClassName?: string;
  openLinkLabel?: string;
}) {
  return (
    <div
      className={`flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center ${className}`}
    >
      <a
        href={pdfPath}
        download={pdfName}
        className={downloadButtonClassName}
      >
        <FaDownload aria-hidden /> Download PDF
      </a>
      <a
        href={pdfPath}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 py-3 px-6 bg-white border border-gray-300 text-gray-800 rounded-lg shadow-sm font-medium hover:bg-gray-50 transition-all w-full sm:w-auto"
      >
        <FaExternalLinkAlt aria-hidden /> {openLinkLabel}
      </a>
    </div>
  );
}

const PDFViewer = ({
  pdfPath,
  pdfName = "document",
  mobileHint = defaultMobileHint,
  showActionLinks = false,
  downloadButtonClassName = defaultDownloadButtonClassName,
  openLinkLabel = "Open in New Tab",
}: PDFViewerProps) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkIfMobile();

    window.addEventListener("resize", checkIfMobile);

    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  return (
    <div className="w-full h-full flex flex-col gap-4">
      {showActionLinks && (
        <PdfActionLinks
          pdfPath={pdfPath}
          pdfName={pdfName}
          downloadButtonClassName={downloadButtonClassName}
          openLinkLabel={openLinkLabel}
        />
      )}
      <div className="w-full flex-1 min-h-[70vh] md:min-h-[75vh] rounded-lg overflow-hidden shadow-lg bg-white">
        {isMobile ? (
          <div className="w-full h-full min-h-[50vh] bg-gray-100 p-6 flex flex-col items-center justify-center text-center">
            <p className="mb-6 text-gray-700 font-helvetica">{mobileHint}</p>
            <PdfActionLinks
              pdfPath={pdfPath}
              pdfName={pdfName}
              className="w-full max-w-xs"
              downloadButtonClassName={downloadButtonClassName}
              openLinkLabel={openLinkLabel}
            />
          </div>
        ) : (
          <object
            data={pdfPath}
            type="application/pdf"
            className="w-full h-full min-h-[70vh]"
            aria-label={pdfName}
          >
            <div className="p-8 text-center font-helvetica text-gray-700">
              <p className="mb-6">
                It appears your browser does not support embedded PDFs.
              </p>
              <PdfActionLinks
                pdfPath={pdfPath}
                pdfName={pdfName}
                downloadButtonClassName={downloadButtonClassName}
                openLinkLabel={openLinkLabel}
              />
            </div>
          </object>
        )}
      </div>
    </div>
  );
};

export default PDFViewer;
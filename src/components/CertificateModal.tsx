"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Download } from "lucide-react";

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfPath: string;
  certificateName: string;
}

export default function CertificateModal({
  isOpen,
  onClose,
  pdfPath,
  certificateName,
}: CertificateModalProps) {
  // Prevent background scrolling when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 select-none">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#071826]/80 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-5xl h-[80vh] bg-[#0B1D2E] border border-white/5 shadow-2xl rounded-2xl flex flex-col overflow-hidden z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#071826]/40 select-text">
              <div className="flex flex-col gap-0.5">
                <span className="text-xs uppercase text-orange-primary font-bold tracking-widest">
                  Official Credentials
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white truncate max-w-[250px] sm:max-w-md md:max-w-xl font-display">
                  {certificateName}
                </h3>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <a
                  href={pdfPath}
                  download
                  className="p-2 border border-white/5 hover:border-orange-primary/30 bg-white/2 hover:bg-orange-primary/5 text-gray-400 hover:text-white rounded-xl transition-all duration-300"
                  title="Download Certificate PDF"
                >
                  <Download className="w-4 h-4" />
                </a>
                <a
                  href={pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 border border-white/5 hover:border-orange-primary/30 bg-white/2 hover:bg-orange-primary/5 text-gray-400 hover:text-white rounded-xl transition-all duration-300"
                  title="Open in New Tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  onClick={onClose}
                  className="p-2 border border-white/5 hover:border-red-500/30 bg-white/2 hover:bg-red-500/10 text-gray-400 hover:text-white rounded-xl transition-all duration-300 cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Viewer */}
            <div className="flex-grow w-full bg-[#071826]/60 relative select-text">
              <iframe
                src={`${pdfPath}#toolbar=0`}
                className="w-full h-full border-none"
                title="Credential Viewer"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

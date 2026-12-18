"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

type ProofModalProps = {
  isOpen: boolean;
  image: string;
  title: string;
  clientName: string;
  onClose: () => void;
};

export function ProofModal({
  isOpen,
  image,
  title,
  clientName,
  onClose,
}: ProofModalProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[90] grid place-items-center bg-black/78 px-4 py-8 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} payment proof`}
            className="relative w-full max-w-4xl overflow-hidden rounded-lg border border-emerald-300/24 bg-[#05070d] shadow-[0_0_80px_rgba(110,231,183,0.18)]"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-emerald-300">
                  Payment verified
                </p>
                <h3 className="mt-1 text-xl font-semibold text-white">{clientName}</h3>
              </div>
              <button
                type="button"
                aria-label="Close proof modal"
                onClick={onClose}
                className="grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-white/5 text-white/70 transition hover:border-fuchsia-300/50 hover:text-fuchsia-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6">
              <motion.div
                className="relative aspect-[9/13] overflow-hidden rounded-md border border-white/10 bg-black/50 sm:aspect-[16/10]"
                initial={{ scale: 0.96 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.35, delay: 0.08 }}
              >
                <Image
                  src={image}
                  alt={`${title} payment proof`}
                  fill
                  className="object-contain"
                  sizes="(min-width: 1024px) 820px, 96vw"
                  priority
                />
              </motion.div>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/18 bg-cyan-300/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-cyan-100">
                <ZoomIn className="h-4 w-4" />
                Zoom preview enabled
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

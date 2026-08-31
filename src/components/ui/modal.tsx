"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function Modal({ isOpen, onClose, title, children, className }: ModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs rounded-none" onClick={onClose} />
      <div
        className={cn(
          "relative z-10 w-full max-w-lg border border-neutral-800 bg-white p-6 shadow-2xl rounded-none text-neutral-900",
          className
        )}
      >
        <div className="flex items-center justify-between border-b border-neutral-200 pb-4 mb-4">
          <h2 className="text-lg font-bold uppercase tracking-wider text-neutral-900">{title}</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-neutral-100 text-neutral-500 hover:text-neutral-900 rounded-none transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
}

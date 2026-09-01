"use client";

import React, { createContext, useContext, useState } from "react";
import { X, CheckCircle, AlertTriangle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastType = "success" | "error" | "info";

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: ToastType = "info") => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-2 max-w-md w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={cn(
              "pointer-events-auto flex items-center justify-between p-4 border bg-white shadow-xl text-xs uppercase tracking-wider font-semibold rounded-[3px] transition-all",
              toast.type === "success" && "border-emerald-600 border-l-4 text-emerald-950 bg-emerald-50",
              toast.type === "error" && "border-red-600 border-l-4 text-red-950 bg-red-50",
              toast.type === "info" && "border-[#168238] border-l-4 text-[#172015] bg-[#edf8e7]"
            )}
          >
            <div className="flex items-center space-x-3">
              {toast.type === "success" && <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />}
              {toast.type === "error" && <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />}
              {toast.type === "info" && <Info className="w-5 h-5 text-[#168238] shrink-0" />}
              <span>{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-4 text-neutral-400 hover:text-neutral-900 rounded-[3px]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}

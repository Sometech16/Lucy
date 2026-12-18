"use client";

import * as React from "react";
import { X, CheckCircle2, Info, AlertTriangle, XCircle } from "lucide-react";

export type AlertVariant = "success" | "info" | "warning" | "error";

export interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
}

const alertStyles: Record<AlertVariant, string> = {
  success:
    "border-green-200 bg-green-50 text-green-900",

  info:
    "border-[#9FD6D2] bg-[#F0F9F8] text-[#24514D]",

  warning:
    "border-amber-200 bg-amber-50 text-amber-900",

  error:
    "border-red-200 bg-red-50 text-red-900",
};

const iconStyles: Record<AlertVariant, string> = {
  success: "text-green-600",
  info: "text-[#438F89]",
  warning: "text-amber-600",
  error: "text-red-600",
};

const defaultIcons: Record<AlertVariant, React.ReactNode> = {
  success: <CheckCircle2 className="h-5 w-5" />,
  info: <Info className="h-5 w-5" />,
  warning: <AlertTriangle className="h-5 w-5" />,
  error: <XCircle className="h-5 w-5" />,
};

export function Alert({
  variant = "info",
  title,
  description,
  icon,
  action,
  dismissible = false,
  onDismiss,
  className = "",
}: AlertProps) {
  const [visible, setVisible] = React.useState(true);

  if (!visible) return null;

  const handleDismiss = () => {
    setVisible(false);
    onDismiss?.();
  };

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      aria-live={variant === "error" ? "assertive" : "polite"}
      className={`relative flex gap-3 rounded-xl border p-4 ${alertStyles[variant]} ${className}`}
    >
      <div
        className={`mt-0.5 shrink-0 ${iconStyles[variant]}`}
        aria-hidden="true"
      >
        {icon ?? defaultIcons[variant]}
      </div>

      <div className="min-w-0 flex-1">
        {title && (
          <h3 className="text-sm font-semibold">
            {title}
          </h3>
        )}

        {description && (
          <div
            className={`text-sm leading-6 ${
              title ? "mt-1" : ""
            }`}
          >
            {description}
          </div>
        )}

        {action && (
          <div className="mt-3">
            {action}
          </div>
        )}
      </div>

      {dismissible && (
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss alert"
          className="ml-auto shrink-0 rounded-md p-1 opacity-70 transition hover:bg-black/5 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
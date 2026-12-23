
"use client";

import * as React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

export interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
  icon?: React.ReactNode;
  className?: string;
}

export function ErrorState({
  title = "Something went wrong",
  description = "We couldn't complete your request. Please try again.",
  onRetry,
  retryLabel = "Try again",
  icon,
  className = "",
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={`
        flex flex-col items-center justify-center
        rounded-xl border border-red-200
        bg-red-50/50 p-8 text-center
        ${className}
      `}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
        {icon ?? <AlertCircle className="h-6 w-6" />}
      </div>

      <h2 className="text-lg font-semibold text-[#466978]">
        {title}
      </h2>

      <p className="mt-2 max-w-md text-sm leading-6 text-gray-600">
        {description}
      </p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="
            mt-5 inline-flex items-center justify-center gap-2
            rounded-lg border border-[#9FD6D2]
            bg-white px-4 py-2.5 text-sm font-medium
            text-[#466978] transition-colors
            hover:bg-[#C5FCEE]
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-[#608C97]
            focus-visible:ring-offset-2
          "
        >
          <RefreshCw className="h-4 w-4" />
          {retryLabel}
        </button>
      )}
    </div>
  );
}

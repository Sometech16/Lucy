
import * as React from "react";
import { CheckCircle2 } from "lucide-react";

export interface SuccessMessageProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export function SuccessMessage({
  title = "Success!",
  description,
  icon,
  action,
  className = "",
}: SuccessMessageProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`
        flex items-start gap-3 rounded-xl
        border border-[#9FD6D2]
        bg-[#C5FCEE]/30 p-4
        ${className}
      `}
    >
      <div className="mt-0.5 shrink-0 text-[#466978]">
        {icon ?? <CheckCircle2 className="h-5 w-5" />}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-[#466978]">
          {title}
        </h3>

        {description && (
          <p className="mt-1 text-sm leading-6 text-[#608C97]">
            {description}
          </p>
        )}

        {action && (
          <div className="mt-3">
            {action}
          </div>
        )}
      </div>
    </div>
  );
}

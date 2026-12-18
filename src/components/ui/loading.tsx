import * as React from "react";

export type LoadingVariant =
  | "spinner"
  | "skeleton"
  | "progress"
  | "fullscreen"
  | "inline";

export type LoadingSize = "sm" | "md" | "lg";

export interface LoadingProps {
  variant?: LoadingVariant;
  size?: LoadingSize;
  text?: string;
  progress?: number;
  indeterminate?: boolean;
  className?: string;
  skeletonLines?: number;
}

const spinnerSizes: Record<LoadingSize, string> = {
  sm: "h-4 w-4 border-2",
  md: "h-7 w-7 border-[3px]",
  lg: "h-10 w-10 border-4",
};

const textSizes: Record<LoadingSize, string> = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
};

function Spinner({ size = "md" }: { size?: LoadingSize }) {
  return (
    <div
      className={`rounded-full border-[#9FD6D2] border-t-transparent motion-safe:animate-spin motion-reduce:animate-none ${spinnerSizes[size]}`}
      aria-hidden="true"
    />
  );
}

function Skeleton({
  lines = 3,
}: {
  lines?: number;
}) {
  return (
    <div
      className="w-full space-y-3"
      aria-hidden="true"
    >
      {Array.from({ length: lines }).map((_, index) => (
        <div
          key={index}
          className={`h-4 rounded-md bg-gray-200 motion-safe:animate-pulse motion-reduce:animate-none ${
            index === lines - 1 ? "w-2/3" : "w-full"
          }`}
        />
      ))}
    </div>
  );
}

function ProgressBar({
  progress,
  indeterminate = false,
}: {
  progress?: number;
  indeterminate?: boolean;
}) {
  const value = Math.min(100, Math.max(0, progress ?? 0));

  return (
    <div
      className="h-2 w-full overflow-hidden rounded-full bg-gray-100"
      role="progressbar"
      aria-label="Loading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={indeterminate ? undefined : value}
      aria-valuetext={
        indeterminate ? "Loading" : `${value}% complete`
      }
    >
      {indeterminate ? (
        <div className="h-full w-1/3 rounded-full bg-[#9FD6D2] motion-safe:animate-loading-progress motion-reduce:animate-none" />
      ) : (
        <div
          className="h-full rounded-full bg-[#9FD6D2] transition-[width] duration-300 motion-reduce:transition-none"
          style={{ width: `${value}%` }}
        />
      )}
    </div>
  );
}

export function Loading({
  variant = "spinner",
  size = "md",
  text = "Loading...",
  progress,
  indeterminate = false,
  className = "",
  skeletonLines = 3,
}: LoadingProps) {
  if (variant === "skeleton") {
    return (
      <div
        role="status"
        aria-label={text}
        className={`w-full ${className}`}
      >
        <Skeleton lines={skeletonLines} />
        <span className="sr-only">{text}</span>
      </div>
    );
  }

  if (variant === "progress") {
    return (
      <div className={`w-full space-y-2 ${className}`}>
        <ProgressBar
          progress={progress}
          indeterminate={indeterminate}
        />

        {text && (
          <p
            className={`text-gray-500 ${textSizes[size]}`}
            aria-live="polite"
          >
            {indeterminate ? text : `${text} ${Math.round(
              Math.min(100, Math.max(0, progress ?? 0))
            )}%`}
          </p>
        )}
      </div>
    );
  }

  if (variant === "fullscreen") {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`flex min-h-screen flex-col items-center justify-center gap-4 bg-white ${className}`}
      >
        <Spinner size="lg" />
        <p className="text-sm font-medium text-gray-600">
          {text}
        </p>
      </div>
    );
  }

  if (variant === "inline") {
    return (
      <span
        role="status"
        aria-live="polite"
        className={`inline-flex items-center gap-2 ${className}`}
      >
        <Spinner size={size} />
        {text && (
          <span className={`text-gray-600 ${textSizes[size]}`}>
            {text}
          </span>
        )}
      </span>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <Spinner size={size} />
      {text && (
        <span className={`text-gray-600 ${textSizes[size]}`}>
          {text}
        </span>
      )}
    </div>
  );
}

Loading.displayName = "Loading";
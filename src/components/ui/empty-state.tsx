"use client";

import { useId, type ReactNode } from "react";
import Link from "next/link";
import {
  Database,
  SearchX,
  FolderPlus,
  AlertCircle,
  WifiOff,
  LockKeyhole,
  type LucideIcon,
} from "lucide-react";

import { Button } from "./button";

export type EmptyStateVariant =
  | "no-data"
  | "no-results"
  | "first-time"
  | "error"
  | "no-connection"
  | "permission";

export type EmptyStateSize = "sm" | "md" | "lg";

interface EmptyStateAction {
  label: string;
  onClick?: () => void;
  href?: string;
}

export interface EmptyStateProps {
  variant?: EmptyStateVariant;
  size?: EmptyStateSize;
  title?: string;
  description?: string;
  icon?: ReactNode;
  illustration?: ReactNode;
  primaryAction?: EmptyStateAction;
  secondaryAction?: EmptyStateAction;
  helpText?: ReactNode;
  className?: string;
}

const variantConfig: Record<
  EmptyStateVariant,
  {
    icon: LucideIcon;
    title: string;
    description: string;
  }
> = {
  "no-data": {
    icon: Database,
    title: "No data available",
    description: "There is currently no data to display.",
  },
  "no-results": {
    icon: SearchX,
    title: "No results found",
    description:
      "We couldn't find anything matching your search. Try adjusting your filters.",
  },
  "first-time": {
    icon: FolderPlus,
    title: "Nothing here yet",
    description:
      "Get started by adding your first item. Your content will appear here.",
  },
  error: {
    icon: AlertCircle,
    title: "Something went wrong",
    description:
      "We couldn't load this content. Please try again.",
  },
  "no-connection": {
    icon: WifiOff,
    title: "No internet connection",
    description: "Check your internet connection and try again.",
  },
  permission: {
    icon: LockKeyhole,
    title: "Access restricted",
    description:
      "You don't have permission to view this content.",
  },
};

const sizeStyles: Record<
  EmptyStateSize,
  {
    container: string;
    iconWrapper: string;
    icon: string;
    title: string;
    description: string;
  }
> = {
  sm: {
    container: "px-4 py-6",
    iconWrapper: "h-12 w-12 rounded-xl",
    icon: "h-5 w-5",
    title: "text-sm",
    description: "text-xs",
  },
  md: {
    container: "px-6 py-10",
    iconWrapper: "h-16 w-16 rounded-2xl",
    icon: "h-7 w-7",
    title: "text-lg",
    description: "text-sm",
  },
  lg: {
    container: "px-6 py-16 sm:py-20",
    iconWrapper: "h-20 w-20 rounded-3xl",
    icon: "h-9 w-9",
    title: "text-xl sm:text-2xl",
    description: "text-sm sm:text-base",
  },
};

export function EmptyState({
  variant = "no-data",
  size = "md",
  title,
  description,
  icon,
  illustration,
  primaryAction,
  secondaryAction,
  helpText,
  className = "",
}: EmptyStateProps) {
  const id = useId();

  const config = variantConfig[variant];
  const styles = sizeStyles[size];
  const DefaultIcon = config.icon;

  const renderAction = (
    action: EmptyStateAction,
    primary = false
  ) => {
    const button = (
      <Button
        variant={primary ? "primary" : "secondary"}
        size={size === "sm" ? "sm" : "md"}
        onClick={action.onClick}
      >
        {action.label}
      </Button>
    );

    if (action.href) {
      return (
        <Link
          key={action.label}
          href={action.href}
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-100 focus-visible:ring-offset-2"
        >
          {button}
        </Link>
      );
    }

    return <span key={action.label}>{button}</span>;
  };

  return (
    <section
      className={`flex w-full flex-col items-center justify-center text-center ${styles.container} ${className}`}
      role={variant === "error" ? "alert" : "status"}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
    >
      {illustration ? (
        <div className="mb-4">{illustration}</div>
      ) : (
        <div
          className={`mb-4 flex items-center justify-center bg-brand-100/30 text-brand-300 ${styles.iconWrapper}`}
          aria-hidden="true"
        >
          {icon ?? (
            <DefaultIcon
              className={styles.icon}
              strokeWidth={1.7}
            />
          )}
        </div>
      )}

      <div className="max-w-md space-y-2">
        <h3
          id={`${id}-title`}
          className={`font-semibold tracking-tight text-foreground ${styles.title}`}
        >
          {title ?? config.title}
        </h3>

        <p
          id={`${id}-description`}
          className={`leading-relaxed text-text-secondary ${styles.description}`}
        >
          {description ?? config.description}
        </p>
      </div>

      {(primaryAction || secondaryAction) && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {primaryAction && renderAction(primaryAction, true)}
          {secondaryAction && renderAction(secondaryAction)}
        </div>
      )}

      {helpText && (
        <div className="mt-4 max-w-md text-xs leading-relaxed text-text-secondary">
          {helpText}
        </div>
      )}
    </section>
  );
}
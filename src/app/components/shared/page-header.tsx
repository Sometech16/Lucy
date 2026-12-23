
import * as React from "react";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  action?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  description,
  breadcrumbs = [],
  action,
  className = "",
}: PageHeaderProps) {
  return (
    <div className={`mb-6 space-y-3 ${className}`}>

      {breadcrumbs.length > 0 && (
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-[#608C97]">
            {breadcrumbs.map((item, index) => (
              <li
                key={`${item.label}-${index}`}
                className="flex items-center gap-2"
              >
                {item.href ? (
                  <a
                    href={item.href}
                    className="transition-colors hover:text-[#466978]"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span
                    aria-current={
                      index === breadcrumbs.length - 1
                        ? "page"
                        : undefined
                    }
                    className={
                      index === breadcrumbs.length - 1
                        ? "font-medium text-[#466978]"
                        : ""
                    }
                  >
                    {item.label}
                  </span>
                )}

                {index < breadcrumbs.length - 1 && (
                  <ChevronRight className="h-4 w-4" />
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#466978] sm:text-3xl">
            {title}
          </h1>

          {description && (
            <p className="mt-1 text-sm text-[#608C97]">
              {description}
            </p>
          )}
        </div>

        {action && (
          <div className="flex shrink-0 items-center gap-2">
            {action}
          </div>
        )}
      </div>
    </div>
  );
}

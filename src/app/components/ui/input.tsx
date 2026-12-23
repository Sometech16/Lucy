
"use client";

import * as React from "react";
import { AlertCircle } from "lucide-react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<
  HTMLInputElement,
  InputProps
>(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      className = "",
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;

    return (
      <div className="w-full space-y-1.5">

        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-[#466978]"
          >
            {label}

            {props.required && (
              <span className="ml-1 text-red-500">*</span>
            )}
          </label>
        )}

        <div
          className={`
            flex items-center gap-2 rounded-lg border
            bg-white px-3 transition-all duration-200
            focus-within:ring-2
            ${
              error
                ? "border-red-400 focus-within:ring-red-100"
                : "border-[#9FD6D2] focus-within:border-[#608C97] focus-within:ring-[#C5FCEE]"
            }
            ${disabled ? "cursor-not-allowed bg-gray-50 opacity-60" : ""}
          `}
        >

          {leftIcon && (
            <span className="shrink-0 text-[#608C97]">
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={
              error
                ? `${inputId}-error`
                : helperText
                  ? `${inputId}-helper`
                  : undefined
            }
            className={`
              h-10 w-full bg-transparent text-sm
              text-[#466978] outline-none
              placeholder:text-gray-400
              disabled:cursor-not-allowed
              ${className}
            `}
            {...props}
          />

          {rightIcon && (
            <span className="shrink-0 text-[#608C97]">
              {rightIcon}
            </span>
          )}
        </div>

        {error && (
          <p
            id={`${inputId}-error`}
            className="flex items-center gap-1 text-xs text-red-600"
            role="alert"
          >
            <AlertCircle className="h-3.5 w-3.5" />
            {error}
          </p>
        )}

        {!error && helperText && (
          <p
            id={`${inputId}-helper`}
            className="text-xs text-[#608C97]"
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

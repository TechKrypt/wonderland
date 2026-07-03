/**
 * FormField — label + control + error message wrapper that keeps
 * form markup consistent and accessible.
 */
import type { ReactNode } from "react";
import { Label } from "@/components/ui/label";

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
  required?: boolean;
}

export function FormField({ id, label, error, children, required }: FormFieldProps) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>
        {label}
        {required && <span className="ml-0.5 text-crimson" aria-hidden>*</span>}
      </Label>
      {children}
      {error && (
        <p role="alert" className="text-xs text-crimson">
          {error}
        </p>
      )}
    </div>
  );
}

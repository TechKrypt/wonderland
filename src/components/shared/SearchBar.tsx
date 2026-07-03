/**
 * SearchBar — controlled search input used on Projects & News.
 */
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label: string;
}

export function SearchBar({ value, onChange, placeholder = "Search…", label }: SearchBarProps) {
  return (
    <div className="relative w-full max-w-sm">
      <label htmlFor={`search-${label}`} className="sr-only">
        {label}
      </label>
      <Search aria-hidden className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
      <Input
        id={`search-${label}`}
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="pl-10"
      />
    </div>
  );
}

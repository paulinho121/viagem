"use client";

import { useMemo, useState } from "react";
import { searchAirports } from "@/lib/airports";

interface AirportInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

export function AirportInput({ id, label, value, onChange, placeholder }: AirportInputProps) {
  const [open, setOpen] = useState(false);
  const suggestions = useMemo(() => searchAirports(value).slice(0, 6), [value]);

  return (
    <div className="flex-1 relative">
      <label className="block text-xs uppercase text-on-surface-variant mb-1" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        placeholder={placeholder}
        required
        autoComplete="off"
        className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-lg px-3 py-2 font-label-mono uppercase text-on-surface focus:outline-none focus:border-secondary-container"
      />
      {open && suggestions.length > 0 && (
        <ul className="absolute z-10 mt-1 w-full glass-card rounded-lg overflow-hidden border border-outline-variant/40 max-h-48 overflow-y-auto">
          {suggestions.map((airport) => (
            <li key={airport.code}>
              <button
                type="button"
                onMouseDown={() => {
                  onChange(airport.code);
                  setOpen(false);
                }}
                className="w-full text-left px-3 py-2 hover:bg-secondary/10 transition-colors flex items-center justify-between gap-2 text-sm"
              >
                <span className="font-label-mono text-secondary shrink-0">{airport.code}</span>
                <span className="text-on-surface-variant truncate">{airport.city}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

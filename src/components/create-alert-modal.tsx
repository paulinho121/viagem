"use client";

import { useState } from "react";
import { Icon } from "./icon";

interface CreateAlertModalProps {
  onClose: () => void;
  onCreate: (data: { origin: string; destination: string; targetPrice: number }) => void;
}

export function CreateAlertModal({ onClose, onCreate }: CreateAlertModalProps) {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [targetPrice, setTargetPrice] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const price = Number(targetPrice);
    if (!origin || !destination || !price) return;
    onCreate({ origin: origin.toUpperCase(), destination: destination.toUpperCase(), targetPrice: price });
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-end md:items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <form
        onSubmit={handleSubmit}
        className="relative glass-card neon-glow rounded-t-2xl md:rounded-2xl p-6 w-full md:max-w-md bg-surface-container-low"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-headline-md text-headline-md">New Price Alert</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="text-on-surface-variant hover:text-primary">
            <Icon name="close" />
          </button>
        </div>

        <div className="flex gap-3 mb-4">
          <div className="flex-1">
            <label className="block text-xs uppercase text-on-surface-variant mb-1" htmlFor="origin">
              Origin
            </label>
            <input
              id="origin"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              maxLength={3}
              placeholder="GRU"
              required
              className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-lg px-3 py-2 font-label-mono uppercase text-on-surface focus:outline-none focus:border-secondary-container"
            />
          </div>
          <div className="flex-1">
            <label className="block text-xs uppercase text-on-surface-variant mb-1" htmlFor="destination">
              Destination
            </label>
            <input
              id="destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              maxLength={3}
              placeholder="LIS"
              required
              className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-lg px-3 py-2 font-label-mono uppercase text-on-surface focus:outline-none focus:border-secondary-container"
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-xs uppercase text-on-surface-variant mb-1" htmlFor="targetPrice">
            Target price (R$)
          </label>
          <input
            id="targetPrice"
            type="number"
            min={1}
            value={targetPrice}
            onChange={(e) => setTargetPrice(e.target.value)}
            placeholder="3800"
            required
            className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-lg px-3 py-2 font-label-mono text-on-surface focus:outline-none focus:border-secondary-container"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-secondary text-on-secondary-container py-3 rounded-lg font-label-sm hover:brightness-110 transition-all"
        >
          Create Alert
        </button>
      </form>
    </div>
  );
}

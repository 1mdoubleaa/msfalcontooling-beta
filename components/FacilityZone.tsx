"use client";
import { useState } from "react";

export interface MachineItem {
  name: string;
  imagePath?: string;
  description: string;
}

export interface ZoneSection {
  title: string;
  items: MachineItem[];
}

export interface ZoneData {
  id: string;
  title: string;
  zoneImagePath: string;
  intro: string;
  sections: ZoneSection[];
}

export default function FacilityZone({ zone }: { zone: ZoneData }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-msf-border rounded-xl overflow-hidden">
      {/* ── Accordion header ── */}
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-center justify-between p-5 sm:p-6 bg-msf-panel hover:bg-msf-border transition-colors text-left gap-4"
      >
        <div className="flex items-center gap-4">
          <div
            className="relative rounded-lg overflow-hidden shrink-0 bg-msf-border"
            style={{ width: 88, height: 60 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={zone.zoneImagePath}
              alt={zone.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <h3 className="font-display text-xl sm:text-2xl text-msf-white tracking-wide leading-tight">
            {zone.title}
          </h3>
        </div>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`w-6 h-6 text-msf-red shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {/* ── Accordion body ── */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          open ? "max-h-[9999px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-msf-dark px-5 sm:px-6 py-6 space-y-10">
          <p className="text-msf-grey leading-relaxed max-w-3xl">{zone.intro}</p>

          {zone.sections.map((section) => (
            <div key={section.title}>
              <h4 className="font-display text-xl text-msf-red mb-5 tracking-wide">
                {section.title}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {section.items.map((item) => (
                  <MachineCard key={item.name} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MachineCard({ item }: { item: MachineItem }) {
  return (
    <div className="bg-msf-panel rounded-lg overflow-hidden border border-msf-border flex flex-col">
      {item.imagePath && (
        <div className="relative w-full overflow-hidden bg-msf-border" style={{ height: 200 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.imagePath}
            alt={item.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      )}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h5 className="text-msf-white font-semibold text-sm leading-snug">
          {item.name}
        </h5>
        <p className="text-msf-grey text-xs leading-relaxed">{item.description}</p>
      </div>
    </div>
  );
}

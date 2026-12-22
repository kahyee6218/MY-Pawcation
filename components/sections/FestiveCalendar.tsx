import * as React from 'react';
import { useState } from 'react';
import { CalendarDays, ArrowRight } from 'lucide-react';
import { SectionTitle } from '../ui/Elements';

type Tier = 'Normal' | 'Peak' | 'CNY';
type FestiveInfo = { festival: string; short: string; tier: Tier };

const MONTHS = [
  { year: 2027, month: 0, label: 'January 2027' },
  { year: 2027, month: 1, label: 'February 2027' },
  { year: 2027, month: 2, label: 'March 2027' },
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function iso(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function range(startISO: string, endISO: string): string[] {
  const out: string[] = [];
  let cur = new Date(startISO + 'T00:00:00');
  const end = new Date(endISO + 'T00:00:00');
  while (cur <= end) {
    out.push(iso(cur));
    cur = new Date(cur.getTime() + 86400000);
  }
  return out;
}

const FESTIVE: Record<string, FestiveInfo> = {};
function mark(dates: string[], festival: string, short: string, tier: Tier) {
  dates.forEach((d) => { FESTIVE[d] = { festival, short, tier }; });
}

mark(range('2026-12-28', '2027-01-03'), 'New Year', 'New Year', 'Peak');
mark(range('2027-01-15', '2027-01-24'), 'Thaipusam', 'Thaipusam', 'Peak');
mark(range('2027-02-04', '2027-02-14'), 'Chinese New Year', 'CNY', 'CNY');
mark(range('2027-02-19', '2027-02-28'), 'Nuzul Al-Quran', 'Nuzul', 'Peak');
mark(range('2027-03-05', '2027-03-14'), 'Hari Raya Aidilfitri', 'Raya', 'Peak');

const LEGEND = [
  { label: 'Normal rate', cls: 'bg-stone-100 text-stone-500' },
  { label: 'Peak / Festive rate', cls: 'bg-brand-brown text-white' },
  { label: 'CNY rate', cls: 'bg-red-600 text-white' },
];

export const FestiveCalendar: React.FC = () => {
  const [activeMonth, setActiveMonth] = useState(0);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const mon = MONTHS[activeMonth];
  const first = new Date(mon.year, mon.month, 1);
  const startWeekday = first.getDay(); // 0 = Sunday
  const daysInMonth = new Date(mon.year, mon.month + 1, 0).getDate();
  const leadStart = new Date(mon.year, mon.month, 1 - startWeekday);
  const totalCells = Math.ceil((startWeekday + daysInMonth) / 7) * 7;

  const cells: { d: Date; key: string; inMonth: boolean; fest?: FestiveInfo }[] = [];
  for (let i = 0; i < totalCells; i++) {
    const d = new Date(leadStart.getTime() + i * 86400000);
    const key = iso(d);
    cells.push({ d, key, inMonth: d.getMonth() === mon.month, fest: FESTIVE[key] });
  }

  const selected = selectedKey ? FESTIVE[selectedKey] : null;
  const selectedDate = selectedKey ? new Date(selectedKey + 'T00:00:00') : null;

  const tierBadge = selected
    ? selected.tier === 'CNY'
      ? 'bg-red-600 text-white'
      : selected.tier === 'Peak'
        ? 'bg-brand-brown text-white'
        : 'bg-stone-200 text-stone-600'
    : '';

  return (
    <section id="festive-calendar" className="py-16 bg-white scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Festive Calendar" subtitle="Know When Peak & CNY Rates Apply" />

        {/* Month tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-brand-cream p-1 rounded-full shadow-sm inline-flex flex-wrap justify-center">
            {MONTHS.map((m, i) => (
              <button
                key={m.label}
                onClick={() => { setActiveMonth(i); setSelectedKey(null); }}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 flex items-center gap-2 ${
                  activeMonth === i ? 'bg-brand-green text-white shadow-md' : 'text-stone-500 hover:bg-white'
                }`}
              >
                <CalendarDays size={15} />
                {m.label.replace(' 2027', '')}
              </button>
            ))}
          </div>
        </div>

        {/* Calendar */}
        <div className="max-w-lg mx-auto">
          <div className="grid grid-cols-7 gap-1.5 mb-1.5">
            {WEEKDAYS.map((w) => (
              <div key={w} className="text-center text-[10px] font-extrabold uppercase tracking-wider text-stone-400 py-1">
                {w}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {cells.map((c) => {
              const base = 'relative h-12 sm:h-14 rounded-xl text-sm font-bold flex flex-col items-center justify-center transition-all duration-150';
              const style = c.fest
                ? c.fest.tier === 'CNY'
                  ? 'bg-red-600 text-white shadow-sm hover:scale-[1.04]'
                  : 'bg-brand-brown text-white shadow-sm hover:scale-[1.04]'
                : 'bg-stone-100 text-stone-500 hover:bg-stone-200';
              return (
                <button
                  key={c.key}
                  onClick={() => setSelectedKey(c.key)}
                  className={`${base} ${style} ${!c.inMonth ? 'opacity-30' : ''} ${
                    selectedKey === c.key ? 'ring-2 ring-brand-green ring-offset-2' : ''
                  }`}
                >
                  <span>{c.d.getDate()}</span>
                  {c.fest && (
                    <span className="text-[8px] leading-none mt-0.5 px-0.5 truncate max-w-full">{c.fest.short}</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {LEGEND.map((l) => (
              <div key={l.label} className="flex items-center gap-2 text-xs font-semibold text-stone-600">
                <span className={`w-4 h-4 rounded-md ${l.cls}`} />
                {l.label}
              </div>
            ))}
          </div>

          {/* Selected date panel */}
          {selectedDate && selected && (
            <div className="mt-6 rounded-2xl border border-brand-sand bg-brand-cream p-5 text-center animate-fade-in">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="font-display font-extrabold text-brand-dark text-base">
                  {selectedDate.toLocaleDateString('en-MY', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
                <span className={`text-[11px] font-bold px-3 py-1 rounded-full ${tierBadge}`}>
                  {selected.tier === 'CNY' ? 'CNY rate' : selected.tier === 'Peak' ? `${selected.festival} · Peak rate` : 'Normal rate'}
                </span>
              </div>
              <p className="text-sm text-stone-600 mt-2">
                {selected.tier === 'CNY'
                  ? 'Chinese New Year pricing applies on this date.'
                  : selected.tier === 'Peak'
                    ? `${selected.festival} festive / peak pricing applies on this date.`
                    : 'Standard (normal) pricing applies on this date.'}
              </p>
              <a href="#pricing" className="inline-flex items-center gap-1.5 mt-3 text-sm font-bold text-brand-green hover:text-brand-brown transition-colors">
                See full price list <ArrowRight size={14} />
              </a>
            </div>
          )}
        </div>

        {/* Note */}
        <p className="text-center text-xs text-stone-400 mt-8 max-w-2xl mx-auto">
          Festive / peak periods are charged on a weekly basis. Coloured dates indicate peak or CNY rates; plain dates are at the normal rate.
        </p>
      </div>
    </section>
  );
};

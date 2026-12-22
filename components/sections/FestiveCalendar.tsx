import * as React from 'react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, ArrowRight } from 'lucide-react';
import { SectionTitle } from '../ui/Elements';

type Tier = 'Normal' | 'Peak' | 'CNY';
type FestiveInfo = { festival: string; short: string; tier: Tier };

const MONTHS = [
  { year: 2027, month: 0, label: 'January' },
  { year: 2027, month: 1, label: 'February' },
  { year: 2027, month: 2, label: 'March' },
  { year: 2027, month: 3, label: 'April' },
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
mark(range('2027-04-29', '2027-04-30'), 'Peak', 'Peak', 'Peak');

const LEGEND = [
  { label: 'Normal rate', cls: 'bg-stone-100 text-stone-500' },
  { label: 'Peak / Festive rate', cls: 'bg-brand-brown text-white' },
  { label: 'CNY rate', cls: 'bg-[#FFD700] text-brand-dark' },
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
      ? 'bg-[#FFD700] text-brand-dark'
      : selected.tier === 'Peak'
        ? 'bg-brand-brown text-white'
        : 'bg-stone-200 text-stone-600'
    : '';

  return (
    <section id="festive-calendar" className="py-12 bg-gradient-to-b from-white to-brand-cream/40 scroll-mt-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <SectionTitle title="Festive Calendar" subtitle="2027 Peak & CNY Dates" />

          {/* Month tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-brand-cream p-1 rounded-full shadow-sm inline-flex flex-wrap justify-center gap-1">
              {MONTHS.map((m, i) => (
                <motion.button
                  key={m.label}
                  onClick={() => { setActiveMonth(i); setSelectedKey(null); }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-4 sm:px-5 py-2 rounded-full text-sm sm:text-base font-bold transition-colors duration-300 flex items-center gap-2 ${
                    activeMonth === i ? 'bg-brand-green text-white shadow-md' : 'text-stone-500 hover:bg-white'
                  }`}
                >
                  <CalendarDays size={16} />
                  {m.label}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Calendar */}
          <div className="max-w-md mx-auto">
            <div className="grid grid-cols-7 gap-1 mb-1">
              {WEEKDAYS.map((w) => (
                <div key={w} className="text-center text-[11px] font-extrabold uppercase tracking-wider text-stone-400 py-1">
                  {w}
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={mon.label}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="grid grid-cols-7 gap-1"
              >
                {cells.map((c) => {
                  const style = c.fest
                    ? c.fest.tier === 'CNY'
                      ? 'bg-[#FFD700] text-brand-dark shadow-md shadow-yellow-500/40'
                      : 'bg-brand-brown text-white shadow-md shadow-brand-brown/20'
                    : 'bg-stone-100 text-stone-500 hover:bg-stone-200';
                  return (
                    <motion.button
                      key={c.key}
                      onClick={() => setSelectedKey(c.key)}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                      className={`relative h-12 sm:h-14 rounded-xl text-base sm:text-lg font-extrabold flex flex-col items-center justify-center leading-none ${
                        !c.inMonth ? 'opacity-30' : ''
                      } ${style} ${
                        selectedKey === c.key ? 'ring-2 ring-brand-green ring-offset-2' : ''
                      }`}
                    >
                      <span>{c.d.getDate()}</span>
                      {c.fest && (
                        <span className="text-[9px] sm:text-[10px] font-bold leading-none mt-1 px-1 truncate max-w-full">
                          {c.fest.short}
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </motion.div>
            </AnimatePresence>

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
            <AnimatePresence>
              {selectedDate && selected && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className="mt-6 rounded-2xl border border-brand-sand bg-brand-cream p-5 text-center"
                >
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
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Note */}
          <p className="text-center text-xs text-stone-400 mt-8 max-w-2xl mx-auto">
            Festive / peak periods are charged on a weekly basis. Coloured dates indicate peak or CNY rates; plain dates are at the normal rate.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

import React, { useEffect, useState } from 'react';
import { useSiteStore } from '../../store/useSiteStore';
import { getOpenStatus } from '../../utils/schedule';

/** "Aberto agora · até 20:00", calculado pelos horários cadastrados no painel. */
export const OpenStatus: React.FC<{ variant?: 'dark' | 'light' }> = ({ variant = 'dark' }) => {
  const hoursList = useSiteStore((s) => s.business.hoursList);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const status = getOpenStatus(hoursList, now);
  if (!status) return null;

  const isLight = variant === 'light';
  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${
        isLight ? 'bg-white/10 text-cream' : 'bg-white border border-wheat/30 text-coffee'
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-[#1FA855]' : 'bg-terracotta'}`}
      />
      <span>
        <strong className="font-extrabold">{status.isOpen ? 'Aberto' : 'Fechado'}</strong> ·{' '}
        {status.detail}
      </span>
    </span>
  );
};

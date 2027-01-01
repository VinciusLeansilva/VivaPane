import { BusinessHoursItem } from '../types';
import { normalizeText } from './text';

const WEEKDAYS = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'];
const WEEKDAY_PLURALS = [
  'aos domingos',
  'às segundas-feiras',
  'às terças-feiras',
  'às quartas-feiras',
  'às quintas-feiras',
  'às sextas-feiras',
  'aos sábados',
];

/** 'closed' = fechado; null = texto livre que não dá para interpretar. */
export type DaySchedule = { label: string; ranges: [number, number][] } | 'closed' | null;

/** Data local em AAAA-MM-DD (toISOString usaria UTC e viraria o dia às 21h no Brasil). */
export function toLocalISODate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function parseLocalDate(isoDate: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return null;
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

function toMinutes(time: string): number | null {
  const match = /^(\d{1,2}):(\d{2})/.exec(time);
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

/** Entende "Segunda-feira", "Sábado e Domingo" e "Segunda a Sexta". */
function rowCoversWeekday(days: string, weekday: number): boolean {
  const text = normalizeText(days);
  const mentioned = WEEKDAYS.map((name, index) => ({ index, at: text.search(new RegExp(`\\b${name}`)) }))
    .filter((d) => d.at >= 0)
    .sort((a, b) => a.at - b.at)
    .map((d) => d.index);

  if (mentioned.length === 2 && /\s(a|ate)\s/.test(text)) {
    const [start, end] = mentioned;
    return start <= end ? weekday >= start && weekday <= end : weekday >= start || weekday <= end;
  }
  return mentioned.includes(weekday);
}

export function getWeekdaySchedule(hoursList: BusinessHoursItem[], weekday: number): DaySchedule {
  const row = hoursList.find((item) => rowCoversWeekday(item.days, weekday));
  // Sem linha para domingo, a padaria é considerada fechada nesse dia
  if (!row) return weekday === 0 ? 'closed' : null;
  if (normalizeText(row.hours).includes('fechado')) return 'closed';

  const times = [...row.hours.matchAll(/(\d{1,2})\s*(?::|h)\s*(\d{2})?/gi)].map(
    (m) => Number(m[1]) * 60 + Number(m[2] ?? 0)
  );
  if (times.length === 0 || times.length % 2 !== 0) return null;

  const ranges: [number, number][] = [];
  for (let i = 0; i < times.length; i += 2) {
    if (times[i] >= times[i + 1]) return null;
    ranges.push([times[i], times[i + 1]]);
  }
  return { label: row.hours, ranges };
}

/** Mensagem de aviso quando a data cai em dia fechado, ou null. */
export function getClosedDayMessage(
  hoursList: BusinessHoursItem[],
  isoDate: string
): string | null {
  const date = parseLocalDate(isoDate);
  if (!date || getWeekdaySchedule(hoursList, date.getDay()) !== 'closed') return null;
  return `Estamos fechados ${WEEKDAY_PLURALS[date.getDay()]}. Escolha outra data para sua retirada ou entrega.`;
}

export interface ScheduleError {
  field: 'desiredDate' | 'desiredTime';
  message: string;
}

/** Confere se data e horário são futuros e caem dentro do expediente. */
export function validateSchedule(
  hoursList: BusinessHoursItem[],
  isoDate: string,
  time: string,
  now: Date = new Date()
): ScheduleError | null {
  const date = parseLocalDate(isoDate);
  if (!date) {
    return { field: 'desiredDate', message: 'Escolha a data desejada para retirada ou entrega.' };
  }

  const today = toLocalISODate(now);
  if (isoDate < today) {
    return { field: 'desiredDate', message: 'Essa data já passou. Escolha hoje ou uma data futura.' };
  }

  const closedMessage = getClosedDayMessage(hoursList, isoDate);
  if (closedMessage) return { field: 'desiredDate', message: closedMessage };

  const minutes = toMinutes(time);
  if (minutes === null) {
    return { field: 'desiredTime', message: 'Informe o horário aproximado desejado.' };
  }

  if (isoDate === today && minutes <= now.getHours() * 60 + now.getMinutes()) {
    return {
      field: 'desiredTime',
      message: 'Esse horário de hoje já passou. Escolha um horário mais tarde ou outra data.',
    };
  }

  const schedule = getWeekdaySchedule(hoursList, date.getDay());
  if (schedule && schedule !== 'closed') {
    const isOpen = schedule.ranges.some(([open, close]) => minutes >= open && minutes <= close);
    if (!isOpen) {
      return {
        field: 'desiredTime',
        message: `Nesse dia atendemos das ${schedule.label}. Escolha um horário dentro do expediente.`,
      };
    }
  }

  return null;
}

/** Próximo dia aberto a partir de amanhã. */
export function getNextOpenDate(hoursList: BusinessHoursItem[], now: Date = new Date()): string {
  for (let offset = 1; offset <= 7; offset += 1) {
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
    if (getWeekdaySchedule(hoursList, day.getDay()) !== 'closed') return toLocalISODate(day);
  }
  return toLocalISODate(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1));
}

const WEEKDAY_SHORT = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

const formatMinutes = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

/** Situação da loja agora, ou null quando os horários não dão para interpretar. */
export function getOpenStatus(
  hoursList: BusinessHoursItem[],
  now: Date = new Date()
): { isOpen: boolean; detail: string } | null {
  const minutes = now.getHours() * 60 + now.getMinutes();

  for (let offset = 0; offset <= 7; offset += 1) {
    const weekday = (now.getDay() + offset) % 7;
    const schedule = getWeekdaySchedule(hoursList, weekday);
    if (!schedule) return null;
    if (schedule === 'closed') continue;

    if (offset === 0) {
      const current = schedule.ranges.find(([open, close]) => minutes >= open && minutes < close);
      if (current) return { isOpen: true, detail: `até ${formatMinutes(current[1])}` };
    }
    const next = schedule.ranges.find(([open]) => offset > 0 || open > minutes);
    if (next) {
      const day = offset === 0 ? '' : offset === 1 ? 'amanhã ' : `${WEEKDAY_SHORT[weekday]} `;
      return { isOpen: false, detail: `abre ${day}às ${formatMinutes(next[0])}` };
    }
  }
  return null;
}

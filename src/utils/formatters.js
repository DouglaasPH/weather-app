// src/utils/formatters.js

/** "Seg" -> "Segunda-feira" (nomes completos em português, como no mock). */
const WEEKDAY_FULL_PT = {
  Dom: 'Domingo',
  Seg: 'Segunda-feira',
  Ter: 'Terça-feira',
  Qua: 'Quarta-feira',
  Qui: 'Quinta-feira',
  Sex: 'Sexta-feira',
  Sab: 'Sábado',
  Sáb: 'Sábado',
};

export function formatWeekdayFull(weekdayAbbrev) {
  return WEEKDAY_FULL_PT[weekdayAbbrev] || weekdayAbbrev;
}

/** "05:12 am" -> "05:12 AM" (a HG Brasil retorna o sufixo em minúsculas). */
export function formatClockTime(value) {
  if (!value) return '--:--';
  return value.replace(/am|pm/i, (match) => match.toUpperCase());
}

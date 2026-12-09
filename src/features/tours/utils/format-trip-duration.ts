const durationUnitByName: Record<
  string,
  NonNullable<Intl.NumberFormatOptions["unit"]>
> = {
  day: "day",
  days: "day",
  "day(s)": "day",
  d: "day",
  jour: "day",
  jours: "day",
  tag: "day",
  tage: "day",
  день: "day",
  дни: "day",
  дня: "day",
  дней: "day",
  hour: "hour",
  hours: "hour",
  "hour(s)": "hour",
  h: "hour",
  hr: "hour",
  hrs: "hour",
  heure: "hour",
  heures: "hour",
  stunde: "hour",
  stunden: "hour",
  std: "hour",
  час: "hour",
  часа: "hour",
  часы: "hour",
  часов: "hour",
  ч: "hour",
  minute: "minute",
  minutes: "minute",
  "minute(s)": "minute",
  min: "minute",
  mins: "minute",
  minuten: "minute",
  минута: "minute",
  минуты: "minute",
  минут: "minute",
  мин: "minute",
};

export function formatTripDuration(
  value: number,
  durationTypeName: string,
  locale: string,
): string {
  const normalizedType = durationTypeName
    .trim()
    .toLocaleLowerCase()
    .replace(/[().]/g, "");
  const unit = durationUnitByName[normalizedType];

  if (!unit) {
    return durationTypeName ? `${value} ${durationTypeName}` : String(value);
  }

  return new Intl.NumberFormat(locale, {
    style: "unit",
    unit,
    unitDisplay: "long",
  }).format(value);
}

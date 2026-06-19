export function getLocalTime(timezoneOffsetSeconds) {
  const now = new Date();
  const utcTime = now.getTime() + now.getTimezoneOffset() * 60000;
  const localTime = new Date(utcTime + timezoneOffsetSeconds * 1000);
  return localTime;
}

export function getLocalTimeFromTimestamp(dt, timezoneOffsetSeconds) {
  const utcMs = dt * 1000;
  const localMs = utcMs + timezoneOffsetSeconds * 1000;
  // On utilise getUTC*, car localMs représente déjà l'heure locale
  return new Date(localMs);
}

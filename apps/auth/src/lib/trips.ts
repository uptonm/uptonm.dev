const KEY = "last-trip";
/** Longer than a site needs to send somebody back here. */
const TOO_SOON_MS = 20_000;

/** Remembers, in this tab, that we sent somebody to a site. */
export function rememberTrip(url: string) {
  try {
    const trip = { host: new URL(url).host, at: Date.now() };
    sessionStorage.setItem(KEY, JSON.stringify(trip));
  } catch {
    // Without storage, only the check below is lost.
  }
}

/**
 * True when that site sent them straight back. It doesn't accept the sign-in
 * then, and sending them there again would go round in circles for ever.
 */
export function cameStraightBack(url: string): boolean {
  try {
    const { host, at } = JSON.parse(sessionStorage.getItem(KEY) ?? "{}");
    return host === new URL(url).host && Date.now() - at < TOO_SOON_MS;
  } catch {
    return false;
  }
}

export function forgetTrip() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    // Nothing was remembered either.
  }
}

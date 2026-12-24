import { isClerkAPIResponseError } from "@clerk/nextjs/errors";

export const NO_ANSWER =
  "Signing in doesn’t work right now. Try again in a few minutes.";

/** What Clerk's codes mean to the person who signs in. */
const TEXTS: Record<string, string> = {
  form_identifier_not_found: "No account uses this email.",
  form_param_format_invalid: "This isn’t an email address.",
  form_code_incorrect: "That code isn’t right. Try again.",
  verification_expired: "That code is too old. Send a new one.",
  verification_failed: "Too many wrong codes. Send a new one.",
  verification_code_too_many_attempts:
    "Too many wrong codes. Wait a minute, then send a new one.",
  verification_code_too_many_requests:
    "Wait half a minute, then send a new code.",
  verification_code_rate_limit_exceeded:
    "That’s too many codes. Try again later.",
  too_many_requests: "That’s too many tries. Wait a minute, then try again.",
  user_locked: "Too many wrong tries. Wait an hour, then try again.",
};

/** Clerk says so when another tab was faster. */
const SIGNED_IN = new Set(["session_exists", "identifier_already_signed_in"]);

function codeOf(error: unknown): string {
  // Clerk's own check throws for anything that isn't an error, also for null.
  if (!(error instanceof Error) || !isClerkAPIResponseError(error)) return "";
  return error.errors[0]?.code ?? "";
}

export const isSignedInAlready = (error: unknown) =>
  SIGNED_IN.has(codeOf(error));

/** What to tell somebody. Anything unknown counts as Clerk not answering. */
export const textFor = (error: unknown) => TEXTS[codeOf(error)] ?? NO_ANSWER;

/** What can go wrong at Google. The address says which one, when it leads back here. */
const FROM_GOOGLE = {
  "google-account": "This Google account can’t sign in here.",
  google: "Google didn’t finish the sign-in. Try again.",
};

export type GoogleProblem = keyof typeof FROM_GOOGLE;

export const textFromGoogle = (problem: unknown) =>
  typeof problem === "string" && Object.hasOwn(FROM_GOOGLE, problem)
    ? FROM_GOOGLE[problem as GoogleProblem]
    : undefined;

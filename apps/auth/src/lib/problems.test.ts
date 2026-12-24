import { ClerkAPIResponseError } from "@clerk/nextjs/errors";
import { describe, expect, it } from "vitest";
import {
  isSignedInAlready,
  NO_ANSWER,
  textFor,
  textFromGoogle,
} from "@/lib/problems";

const refusal = (code: string) =>
  new ClerkAPIResponseError("Refused", {
    data: [{ code, message: code }],
    status: 422,
  });

describe("textFor", () => {
  it("says what Clerk refused", () => {
    expect(textFor(refusal("form_identifier_not_found"))).toBe(
      "No account uses this email.",
    );
  });

  it.each([refusal("something_new"), new TypeError("Failed to fetch"), null])(
    "never shows an error it doesn't know: %s",
    (error) => {
      expect(textFor(error)).toBe(NO_ANSWER);
    },
  );
});

describe("isSignedInAlready", () => {
  it("knows when another tab was faster", () => {
    expect(isSignedInAlready(refusal("session_exists"))).toBe(true);
    expect(isSignedInAlready(refusal("form_code_incorrect"))).toBe(false);
    // Clerk's answer when nothing went wrong.
    expect(isSignedInAlready(null)).toBe(false);
  });
});

describe("textFromGoogle", () => {
  it("only knows its own problems, whatever the address says", () => {
    expect(textFromGoogle("google")).toContain("Google");
    for (const other of ["Call this number", "toString", ["google"], undefined])
      expect(textFromGoogle(other)).toBeUndefined();
  });
});

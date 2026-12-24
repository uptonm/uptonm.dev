"use client";

import { useClerk, useSignIn } from "@clerk/nextjs";
import { type FormEvent, useEffect, useState } from "react";
import { isSignedInAlready, NO_ANSWER, textFor } from "@/lib/problems";
import { pageWith, type WayBack } from "@/lib/way-back";
import { Button } from "./Button";
import { CodeForm } from "./CodeForm";
import { EmailField } from "./EmailField";
import { Icon } from "./Icon";
import type { Leave } from "./SignIn";
import styles from "./SignInForm.module.css";
import { Lead, Problem, Title } from "./Text";

type Step = "google" | "email";

/** With Google, or with a code by email. There's no way to sign up. */
export function SignInForm({
  back,
  leave,
  problemAtGoogle,
}: {
  back: WayBack;
  leave: Leave;
  problemAtGoogle: string | undefined;
}) {
  const { status } = useClerk();
  const { signIn } = useSignIn();
  const [working, setWorking] = useState<Step>();
  const [problem, setProblem] = useState<
    { at: Step; text: string } | undefined
  >(problemAtGoogle ? { at: "google", text: problemAtGoogle } : undefined);

  // Clerk remembers this, also when a phone reloads the page after a look at the mail.
  // It stays true after the right code, until the page leaves.
  const isCodeSent =
    signIn.firstFactorVerification.strategy === "email_code" &&
    (signIn.status === "needs_first_factor" || signIn.status === "complete");

  // A sign-in that was started and not finished makes the Google button do nothing.
  const isLeftOver = signIn.id !== undefined && !isCodeSent && !working;
  useEffect(() => {
    if (isLeftOver) void signIn.reset();
  }, [isLeftOver, signIn]);

  // Going back from Google shows this page as it was, with everything switched off.
  useEffect(() => {
    const onShow = ({ persisted }: PageTransitionEvent) => {
      if (persisted) setWorking(undefined);
    };
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  if (isCodeSent) return <CodeForm leave={leave} />;

  function fail(at: Step, error: unknown) {
    // Another tab was faster, and this one doesn't know yet.
    if (isSignedInAlready(error)) return window.location.reload();
    setProblem({ at, text: textFor(error) });
    setWorking(undefined);
  }

  async function goToGoogle() {
    setProblem(undefined);
    setWorking("google");
    const { origin } = window.location;
    const { error } = await signIn.sso({
      strategy: "oauth_google",
      // Back here first. This page then leads on, as for everybody who is signed in.
      redirectUrl: origin + pageWith("/", back),
      redirectCallbackUrl: origin + pageWith("/google", back),
    });
    if (error) fail("google", error);
  }

  async function sendCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    setProblem(undefined);
    setWorking("email");
    const { error } = await signIn.emailCode.sendCode({
      emailAddress: String(email).trim(),
    });
    if (error) return fail("email", error);
    setWorking(undefined);
  }

  return (
    <>
      <Title>Sign in</Title>
      <Lead>
        {back.isAsked ? "to continue to " : "to "}
        <b>{back.site.name}</b>
      </Lead>
      {status === "error" && <Problem>{NO_ANSWER}</Problem>}
      <Button
        type="button"
        disabled={working !== undefined}
        onClick={() => void goToGoogle()}
      >
        <Icon name="google" size={16} />
        {working === "google" ? "Opening Google" : "Continue with Google"}
      </Button>
      {problem?.at === "google" && <Problem>{problem.text}</Problem>}
      <p className={styles.or}>or</p>
      <form onSubmit={(event) => void sendCode(event)} className={styles.form}>
        <EmailField
          name="email"
          required
          problem={problem?.at === "email" ? problem.text : undefined}
        />
        <Button look="primary" disabled={working !== undefined}>
          {working === "email" ? "Sending a code" : "Email me a code"}
        </Button>
      </form>
      <p className={styles.note}>One sign-in for everything on uptonm.dev</p>
    </>
  );
}

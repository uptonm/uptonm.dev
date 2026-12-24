"use client";

import { useSignIn } from "@clerk/nextjs";
import { type FormEvent, useEffect, useId, useRef, useState } from "react";
import { isSignedInAlready, NO_ANSWER, textFor } from "@/lib/problems";
import { Button } from "./Button";
import { CODE_LENGTH, CodeField } from "./CodeField";
import type { Leave } from "./SignIn";
import styles from "./SignInForm.module.css";
import { Lead, Problem, Title } from "./Text";

/** Asks for the code that Clerk sent by email. */
export function CodeForm({ leave }: { leave: Leave }) {
  const { signIn } = useSignIn();
  const [code, setCode] = useState("");
  const [isWorking, setIsWorking] = useState(false);
  const [isSentAgain, setIsSentAgain] = useState(false);
  const [problem, setProblem] = useState<string>();
  const field = useRef<HTMLInputElement>(null);
  const problemId = useId();

  useEffect(() => field.current?.focus(), []);

  function start() {
    setIsWorking(true);
    setIsSentAgain(false);
    setProblem(undefined);
  }

  function fail(text: string) {
    setIsWorking(false);
    setProblem(text);
    // The next digit then replaces the whole code.
    field.current?.focus();
    field.current?.select();
  }

  async function check(event: FormEvent) {
    event.preventDefault();
    start();
    const { error } = await signIn.emailCode.verifyCode({ code });
    if (isSignedInAlready(error)) return window.location.reload();
    if (error) return fail(textFor(error));
    // Such as a second step, which no account here has.
    if (signIn.status !== "complete") return fail(NO_ANSWER);

    const finished = await signIn.finalize({
      navigate: ({ decorateUrl }) => leave(decorateUrl),
    });
    if (finished.error) fail(textFor(finished.error));
  }

  async function sendAgain() {
    start();
    const { error } = await signIn.emailCode.sendCode();
    if (error) return fail(textFor(error));
    setCode("");
    setIsWorking(false);
    setIsSentAgain(true);
    field.current?.focus();
  }

  return (
    <>
      <Title>Check your email</Title>
      <Lead>
        We sent a code to <b>{signIn.identifier}</b>.
      </Lead>
      <form onSubmit={(event) => void check(event)} className={styles.form}>
        <CodeField
          ref={field}
          value={code}
          onChange={(next) => {
            setCode(next);
            setProblem(undefined);
          }}
          describedBy={problem ? problemId : undefined}
        />
        {problem && <Problem id={problemId}>{problem}</Problem>}
        <Button
          look="primary"
          disabled={isWorking || code.length < CODE_LENGTH}
        >
          Sign in
        </Button>
      </form>
      <div className={styles.links}>
        <Button
          type="button"
          look="quiet"
          disabled={isWorking}
          onClick={() => void sendAgain()}
        >
          Send a new code
        </Button>
        <Button
          type="button"
          look="quiet"
          disabled={isWorking}
          onClick={() => void signIn.reset()}
        >
          Use another way
        </Button>
      </div>
      <p role="status" className={styles.sent}>
        {isSentAgain && "We sent a new code."}
      </p>
    </>
  );
}

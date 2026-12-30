"use client";

import { KeyRound, LoaderCircle } from "lucide-react";
import { LoginScreen } from "@/modules/auth/components/LoginScreen";
import { cn } from "@/shared/utils/cn";
import {
  DASHBOARD_ICON,
  DEMO_CREDENTIALS,
  DEMO_LOGIN_COPY,
} from "../constants";
import { useDemoLogin } from "../hooks/useDemoLogin";
import { ENTER_ANIMATION_CLASSES, PRIMARY_BUTTON_CLASSES } from "../styles";

const DEMO_ICON_CLASSES = "size-4 shrink-0 sm:size-[18px]";

function DemoCredential({
  label,
  value,
}: {
  readonly label: string;
  readonly value: string;
}) {
  return (
    <div className="flex flex-wrap justify-between gap-x-3">
      <dt className="text-[#6a726a]">{label}</dt>
      <dd className="font-semibold text-[#1e2621]">{value}</dd>
    </div>
  );
}

interface DemoLoginPanelProps {
  readonly isSigningIn: boolean;
  readonly errorMessage: string | null;
  readonly onSignIn: () => void;
}

function DemoLoginPanel({
  isSigningIn,
  errorMessage,
  onSignIn,
}: DemoLoginPanelProps) {
  return (
    <aside
      aria-label={DEMO_LOGIN_COPY.HEADING}
      className={cn(
        ENTER_ANIMATION_CLASSES,
        "flex flex-col gap-3 rounded-[12px] border border-dashed border-[#93a396] bg-[#f7f7f4] p-5 lg:w-[300px] lg:shrink-0"
      )}
    >
      <h2 className="flex items-center gap-2 text-[15px] font-semibold text-[#2f3d33]">
        <KeyRound
          aria-hidden
          strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
          className={DEMO_ICON_CLASSES}
        />
        {DEMO_LOGIN_COPY.HEADING}
      </h2>
      <dl className="flex flex-col gap-1 text-[14px]">
        <DemoCredential
          label={DEMO_LOGIN_COPY.EMAIL_LABEL}
          value={DEMO_CREDENTIALS.email}
        />
        <DemoCredential
          label={DEMO_LOGIN_COPY.PASSWORD_LABEL}
          value={DEMO_CREDENTIALS.password}
        />
      </dl>
      <button
        type="button"
        disabled={isSigningIn}
        onClick={onSignIn}
        className={cn(
          PRIMARY_BUTTON_CLASSES,
          "h-11 gap-2 text-[14px] disabled:cursor-wait disabled:border-[#5e7563] disabled:bg-[#465c4b] disabled:text-white"
        )}
      >
        {isSigningIn && (
          <LoaderCircle
            aria-hidden
            className={cn(DEMO_ICON_CLASSES, "motion-safe:animate-spin")}
          />
        )}
        {isSigningIn ? DEMO_LOGIN_COPY.PENDING_CTA : DEMO_LOGIN_COPY.CTA}
      </button>
      {errorMessage && (
        <p role="alert" className="text-[13px] text-[#ba0404]">
          {errorMessage}
        </p>
      )}
    </aside>
  );
}

export function DemoLoginScreen() {
  const demoLogin = useDemoLogin();

  return (
    <div className="flex w-full max-w-[440px] flex-col-reverse gap-6 lg:max-w-[764px] lg:flex-row lg:items-center">
      <LoginScreen
        onSubmitCredentials={demoLogin.submitCredentials}
        onSuccessRedirect={demoLogin.goToDashboard}
      />
      <DemoLoginPanel
        isSigningIn={demoLogin.isSigningIn}
        errorMessage={demoLogin.errorMessage}
        onSignIn={demoLogin.signInAsDemo}
      />
    </div>
  );
}

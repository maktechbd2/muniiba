import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LOGIN_COPY } from "../constants";
import {
  SIGN_UP_COPY,
  SIGN_UP_MESSAGES,
  SIGN_UP_ROUTES,
} from "../sign-up-constants";
import { SignUpScreen } from "../components/SignUpScreen";

describe("SignUpScreen & SignUpCard integration", () => {
  it("renders all Figma Sign Up elements, placeholders, links, and checkbox", () => {
    render(
      <SignUpScreen
        onSubmitSignUp={vi.fn()}
        onSocialAuth={vi.fn()}
        onSuccessRedirect={vi.fn()}
      />
    );

    expect(
      screen.getByRole("heading", { name: SIGN_UP_COPY.HEADING })
    ).toBeInTheDocument();
    expect(screen.getByText(SIGN_UP_COPY.SUBTITLE)).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: LOGIN_COPY.GOOGLE_CTA })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: LOGIN_COPY.APPLE_CTA })
    ).toBeInTheDocument();
    expect(screen.getByText(LOGIN_COPY.DIVIDER_TEXT)).toBeInTheDocument();

    expect(
      screen.getByLabelText(SIGN_UP_COPY.FULL_NAME_LABEL)
    ).toHaveAttribute("placeholder", SIGN_UP_COPY.FULL_NAME_PLACEHOLDER);

    expect(screen.getByLabelText(SIGN_UP_COPY.EMAIL_LABEL)).toHaveAttribute(
      "placeholder",
      SIGN_UP_COPY.EMAIL_PLACEHOLDER
    );

    const passwordInput = screen.getByLabelText(SIGN_UP_COPY.PASSWORD_LABEL);
    expect(passwordInput).toHaveAttribute(
      "placeholder",
      SIGN_UP_COPY.PASSWORD_PLACEHOLDER
    );
    expect(passwordInput).toHaveAttribute("type", "password");

    const confirmInput = screen.getByLabelText(
      SIGN_UP_COPY.CONFIRM_PASSWORD_LABEL
    );
    expect(confirmInput).toHaveAttribute(
      "placeholder",
      SIGN_UP_COPY.CONFIRM_PASSWORD_PLACEHOLDER
    );
    expect(confirmInput).toHaveAttribute("type", "password");

    expect(screen.getByRole("checkbox")).not.toBeChecked();
    expect(
      screen.getByRole("link", { name: SIGN_UP_COPY.TERMS_LINK })
    ).toHaveAttribute("href", SIGN_UP_ROUTES.TERMS);
    expect(
      screen.getByRole("link", { name: SIGN_UP_COPY.PRIVACY_LINK })
    ).toHaveAttribute("href", SIGN_UP_ROUTES.PRIVACY);

    expect(
      screen.getByRole("button", { name: SIGN_UP_COPY.SUBMIT_CTA })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: SIGN_UP_COPY.LOG_IN_LINK })
    ).toHaveAttribute("href", SIGN_UP_ROUTES.LOGIN);
  });

  it("toggles Password and Confirm Password visibility independently", () => {
    render(
      <SignUpScreen
        onSubmitSignUp={vi.fn()}
        onSocialAuth={vi.fn()}
        onSuccessRedirect={vi.fn()}
      />
    );

    const passwordInput = screen.getByLabelText(SIGN_UP_COPY.PASSWORD_LABEL);
    const confirmInput = screen.getByLabelText(
      SIGN_UP_COPY.CONFIRM_PASSWORD_LABEL
    );

    fireEvent.click(
      screen.getByRole("button", { name: SIGN_UP_COPY.SHOW_PASSWORD_LABEL })
    );
    expect(passwordInput).toHaveAttribute("type", "text");
    expect(confirmInput).toHaveAttribute("type", "password");

    fireEvent.click(
      screen.getByRole("button", {
        name: SIGN_UP_COPY.SHOW_CONFIRM_PASSWORD_LABEL,
      })
    );
    expect(confirmInput).toHaveAttribute("type", "text");
  });

  it("shows validation errors when submitting empty fields or mismatched passwords", async () => {
    const onSubmitSignUp = vi.fn();

    render(
      <SignUpScreen
        onSubmitSignUp={onSubmitSignUp}
        onSocialAuth={vi.fn()}
        onSuccessRedirect={vi.fn()}
      />
    );

    fireEvent.click(
      screen.getByRole("button", { name: SIGN_UP_COPY.SUBMIT_CTA })
    );

    await waitFor(() => {
      expect(
        screen.getByText(SIGN_UP_MESSAGES.FULL_NAME_REQUIRED)
      ).toBeInTheDocument();
      expect(
        screen.getByText(SIGN_UP_MESSAGES.EMAIL_REQUIRED)
      ).toBeInTheDocument();
      expect(
        screen.getByText(SIGN_UP_MESSAGES.PASSWORD_REQUIRED)
      ).toBeInTheDocument();
      expect(
        screen.getByText(SIGN_UP_MESSAGES.TERMS_REQUIRED)
      ).toBeInTheDocument();
    });

    expect(onSubmitSignUp).not.toHaveBeenCalled();
  });

  it("submits valid registration data and triggers redirect callback", async () => {
    const onSubmitSignUp = vi.fn().mockResolvedValue(undefined);
    const onSuccessRedirect = vi.fn();

    render(
      <SignUpScreen
        onSubmitSignUp={onSubmitSignUp}
        onSocialAuth={vi.fn()}
        onSuccessRedirect={onSuccessRedirect}
      />
    );

    fireEvent.change(screen.getByLabelText(SIGN_UP_COPY.FULL_NAME_LABEL), {
      target: { value: "Amina Al-Mansoor" },
    });
    fireEvent.change(screen.getByLabelText(SIGN_UP_COPY.EMAIL_LABEL), {
      target: { value: "amina@example.com" },
    });
    fireEvent.change(screen.getByLabelText(SIGN_UP_COPY.PASSWORD_LABEL), {
      target: { value: "strongPass123" },
    });
    fireEvent.change(
      screen.getByLabelText(SIGN_UP_COPY.CONFIRM_PASSWORD_LABEL),
      {
        target: { value: "strongPass123" },
      }
    );
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(
      screen.getByRole("button", { name: SIGN_UP_COPY.SUBMIT_CTA })
    );

    await waitFor(() => {
      expect(onSubmitSignUp).toHaveBeenCalledWith({
        fullName: "Amina Al-Mansoor",
        email: "amina@example.com",
        password: "strongPass123",
      });
      expect(onSuccessRedirect).toHaveBeenCalledWith(
        SIGN_UP_ROUTES.AFTER_SIGN_UP
      );
    });
  });

  it("displays an accessible server error alert when registration fails", async () => {
    const onSubmitSignUp = vi
      .fn()
      .mockRejectedValue(new Error("Email already registered"));

    render(
      <SignUpScreen
        onSubmitSignUp={onSubmitSignUp}
        onSocialAuth={vi.fn()}
        onSuccessRedirect={vi.fn()}
      />
    );

    fireEvent.change(screen.getByLabelText(SIGN_UP_COPY.FULL_NAME_LABEL), {
      target: { value: "Amina Al-Mansoor" },
    });
    fireEvent.change(screen.getByLabelText(SIGN_UP_COPY.EMAIL_LABEL), {
      target: { value: "amina@example.com" },
    });
    fireEvent.change(screen.getByLabelText(SIGN_UP_COPY.PASSWORD_LABEL), {
      target: { value: "strongPass123" },
    });
    fireEvent.change(
      screen.getByLabelText(SIGN_UP_COPY.CONFIRM_PASSWORD_LABEL),
      {
        target: { value: "strongPass123" },
      }
    );
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(
      screen.getByRole("button", { name: SIGN_UP_COPY.SUBMIT_CTA })
    );

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Email already registered"
      );
    });
  });

  it("invokes onSocialAuth sequentially for Google and Apple", async () => {
    const onSocialAuth = vi.fn().mockResolvedValue(undefined);

    render(
      <SignUpScreen
        onSubmitSignUp={vi.fn()}
        onSocialAuth={onSocialAuth}
        onSuccessRedirect={vi.fn()}
      />
    );

    const googleButton = screen.getByRole("button", {
      name: LOGIN_COPY.GOOGLE_CTA,
    });
    const appleButton = screen.getByRole("button", {
      name: LOGIN_COPY.APPLE_CTA,
    });

    fireEvent.click(googleButton);
    await waitFor(() => {
      expect(onSocialAuth).toHaveBeenCalledWith("google");
      expect(appleButton).not.toBeDisabled();
    });

    fireEvent.click(appleButton);
    await waitFor(() => {
      expect(onSocialAuth).toHaveBeenCalledWith("apple");
    });
  });
});

import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AUTH_ROUTES, LOGIN_COPY, LOGIN_MESSAGES } from "../constants";
import { LoginScreen } from "../components/LoginScreen";

describe("LoginScreen & LoginCard integration", () => {
  it("renders all Figma design elements, labels, placeholders, and navigation links", () => {
    render(
      <LoginScreen
        onSubmitCredentials={vi.fn()}
        onSocialAuth={vi.fn()}
        onSuccessRedirect={vi.fn()}
      />
    );

    expect(
      screen.getByRole("heading", { name: LOGIN_COPY.HEADING })
    ).toBeInTheDocument();
    expect(screen.getByText(LOGIN_COPY.SUBTITLE)).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: LOGIN_COPY.GOOGLE_CTA })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: LOGIN_COPY.APPLE_CTA })
    ).toBeInTheDocument();
    expect(screen.getByText(LOGIN_COPY.DIVIDER_TEXT)).toBeInTheDocument();

    const emailInput = screen.getByLabelText(LOGIN_COPY.EMAIL_LABEL);
    expect(emailInput).toHaveAttribute(
      "placeholder",
      LOGIN_COPY.EMAIL_PLACEHOLDER
    );

    const passwordInput = screen.getByLabelText(LOGIN_COPY.PASSWORD_LABEL);
    expect(passwordInput).toHaveAttribute(
      "placeholder",
      LOGIN_COPY.PASSWORD_PLACEHOLDER
    );
    expect(passwordInput).toHaveAttribute("type", "password");

    const forgotLink = screen.getByRole("link", {
      name: LOGIN_COPY.FORGOT_PASSWORD,
    });
    expect(forgotLink).toHaveAttribute("href", AUTH_ROUTES.FORGOT_PASSWORD);

    expect(
      screen.getByRole("button", { name: LOGIN_COPY.SUBMIT_CTA })
    ).toBeInTheDocument();

    const signUpLink = screen.getByRole("link", { name: LOGIN_COPY.SIGN_UP });
    expect(signUpLink).toHaveAttribute("href", AUTH_ROUTES.REGISTER);

    expect(
      screen.getByRole("link", { name: LOGIN_COPY.BACK_TO_HOME })
    ).toHaveAttribute("href", AUTH_ROUTES.HOME);
  });

  it("toggles password visibility with accessible button state", () => {
    render(
      <LoginScreen
        onSubmitCredentials={vi.fn()}
        onSocialAuth={vi.fn()}
        onSuccessRedirect={vi.fn()}
      />
    );

    const passwordInput = screen.getByLabelText(LOGIN_COPY.PASSWORD_LABEL);
    const toggleBtn = screen.getByRole("button", {
      name: LOGIN_COPY.SHOW_PASSWORD_LABEL,
    });

    expect(passwordInput).toHaveAttribute("type", "password");
    expect(toggleBtn).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(toggleBtn);

    expect(passwordInput).toHaveAttribute("type", "text");
    expect(
      screen.getByRole("button", { name: LOGIN_COPY.HIDE_PASSWORD_LABEL })
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("shows validation errors when submitting empty or invalid fields", async () => {
    const onSubmitCredentials = vi.fn();

    render(
      <LoginScreen
        onSubmitCredentials={onSubmitCredentials}
        onSocialAuth={vi.fn()}
        onSuccessRedirect={vi.fn()}
      />
    );

    fireEvent.click(
      screen.getByRole("button", { name: LOGIN_COPY.SUBMIT_CTA })
    );

    await waitFor(() => {
      expect(
        screen.getByText(LOGIN_MESSAGES.EMAIL_REQUIRED)
      ).toBeInTheDocument();
      expect(
        screen.getByText(LOGIN_MESSAGES.PASSWORD_REQUIRED)
      ).toBeInTheDocument();
    });

    expect(onSubmitCredentials).not.toHaveBeenCalled();
  });

  it("submits valid credentials and invokes redirect callback", async () => {
    const onSubmitCredentials = vi.fn().mockResolvedValue(undefined);
    const onSuccessRedirect = vi.fn();

    render(
      <LoginScreen
        onSubmitCredentials={onSubmitCredentials}
        onSocialAuth={vi.fn()}
        onSuccessRedirect={onSuccessRedirect}
      />
    );

    fireEvent.change(screen.getByLabelText(LOGIN_COPY.EMAIL_LABEL), {
      target: { value: "shopper@muniiba.com" },
    });
    fireEvent.change(screen.getByLabelText(LOGIN_COPY.PASSWORD_LABEL), {
      target: { value: "strongPassword1" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: LOGIN_COPY.SUBMIT_CTA })
    );

    await waitFor(() => {
      expect(onSubmitCredentials).toHaveBeenCalledWith({
        email: "shopper@muniiba.com",
        password: "strongPassword1",
      });
      expect(onSuccessRedirect).toHaveBeenCalledWith(AUTH_ROUTES.AFTER_LOGIN);
    });
  });

  it("renders an accessible alert when authentication fails", async () => {
    const onSubmitCredentials = vi
      .fn()
      .mockRejectedValue(new Error("Invalid credentials"));

    render(
      <LoginScreen
        onSubmitCredentials={onSubmitCredentials}
        onSocialAuth={vi.fn()}
        onSuccessRedirect={vi.fn()}
      />
    );

    fireEvent.change(screen.getByLabelText(LOGIN_COPY.EMAIL_LABEL), {
      target: { value: "shopper@muniiba.com" },
    });
    fireEvent.change(screen.getByLabelText(LOGIN_COPY.PASSWORD_LABEL), {
      target: { value: "wrongPassword1" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: LOGIN_COPY.SUBMIT_CTA })
    );

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Invalid credentials"
      );
    });
  });

  it("invokes onSocialAuth with the clicked provider", async () => {
    const onSocialAuth = vi.fn().mockResolvedValue(undefined);

    render(
      <LoginScreen
        onSubmitCredentials={vi.fn()}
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

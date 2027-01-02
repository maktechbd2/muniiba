import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { ProfilePage } from "../components/ProfilePage";
import { DEMO_PROFILE_FORM, DEMO_PROFILE_PREVIEW } from "../profile-data";
import { useProfileStore } from "../profile-store";
import {
  getProfileInitials,
  validatePasswordChange,
  validateProfileForm,
} from "../profile-utils";

beforeEach(() => useProfileStore.getState().reset());

describe("ProfilePage", () => {
  it("shows the Figma personal information, security and preview cards", () => {
    render(<ProfilePage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "My Profile" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Personal information" })
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Full name")).toHaveValue(
      DEMO_PROFILE_FORM.fullName
    );
    expect(screen.getByLabelText("Email address")).toHaveValue(
      DEMO_PROFILE_FORM.email
    );
    expect(screen.getByLabelText("Registration date")).toBeDisabled();
    expect(
      screen.getByRole("heading", { name: "Security settings" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: DEMO_PROFILE_PREVIEW.name })
    ).toBeInTheDocument();
    expect(screen.getByText("VERIFIED SELLER")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Follow" })).toBeInTheDocument();
  });

  it("saves profile changes into the preview card", () => {
    render(<ProfilePage />);
    fireEvent.change(screen.getByLabelText("Full name"), {
      target: { value: "Nadia Karim" },
    });
    fireEvent.change(screen.getByLabelText("Location"), {
      target: { value: "Dhaka" },
    });
    fireEvent.change(screen.getByLabelText("Bio"), {
      target: { value: "Handmade modest wear." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));
    expect(
      screen.getByRole("heading", { name: "Nadia Karim" })
    ).toBeInTheDocument();
    const preview = screen.getByRole("article");
    expect(within(preview).getByText("Dhaka")).toBeInTheDocument();
    expect(within(preview).getByText("Handmade modest wear.")).toBeInTheDocument();
    expect(screen.getAllByText("NK").length).toBeGreaterThan(0);
  });

  it("rejects a mismatched password confirmation", () => {
    render(<ProfilePage />);
    fireEvent.change(screen.getByLabelText("Current password"), {
      target: { value: "Labiso123" },
    });
    fireEvent.change(screen.getByLabelText("New password"), {
      target: { value: "NewPass12" },
    });
    fireEvent.change(screen.getByLabelText("Confirm new password"), {
      target: { value: "OtherPass" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Change password" }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      "New passwords do not match."
    );
  });

  it("accepts a valid password change", () => {
    render(<ProfilePage />);
    fireEvent.change(screen.getByLabelText("Current password"), {
      target: { value: "Labiso123" },
    });
    fireEvent.change(screen.getByLabelText("New password"), {
      target: { value: "NewPass12" },
    });
    fireEvent.change(screen.getByLabelText("Confirm new password"), {
      target: { value: "NewPass12" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Change password" }));
    expect(screen.getByRole("status")).toHaveTextContent("Password updated.");
    expect(useProfileStore.getState().currentPassword).toBe("NewPass12");
  });
});

describe("profile utils", () => {
  it("builds initials and validates forms", () => {
    expect(getProfileInitials("Sarah Ahmed")).toBe("SA");
    expect(validateProfileForm(DEMO_PROFILE_FORM)).toBeNull();
    expect(
      validateProfileForm({ ...DEMO_PROFILE_FORM, fullName: " " })
    ).toBeTruthy();
    expect(
      validatePasswordChange({
        currentPassword: "Labiso123",
        storedPassword: "Labiso123",
        nextPassword: "NewPass12",
        confirmPassword: "NewPass12",
      })
    ).toBeNull();
  });
});

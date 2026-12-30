import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useCartStore } from "@/modules/cart/cart-store";
import { useWishlistStore } from "@/modules/customers/wishlist-store";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import { HEADER_COPY, LANDING_ROUTES } from "@/modules/landing/constants";
import { NAV_CATEGORIES } from "@/modules/landing/data";
import { ContactDetailsCard } from "../components/ContactDetailsCard";
import { ContactForm } from "../components/ContactForm";
import { ContactPage } from "../components/ContactPage";
import {
  CONTACT_COPY,
  CONTACT_DETAILS,
  CONTACT_ERRORS,
  CONTACT_IDS,
  CONTACT_LIMITS,
} from "../constants";
import { CONTACT_CHANNELS, CONTACT_FACTS, CONTACT_FIELDS } from "../data";

const ANSWERS = {
  fullName: "Amina Hassan",
  phone: "+1 206 555 0123",
  email: "amina@example.com",
  subject: "Order help",
  message: "<b>Where is</b> my recent order?",
};
const OFF_BRAND_COPY = /maktech|institute|campus|syllabus|ISO 9001|dhaka/i;

function field(label: string) {
  return screen.getByRole("textbox", { name: label });
}

function fillForm() {
  for (const { name, label } of CONTACT_FIELDS) {
    fireEvent.change(field(label), { target: { value: ANSWERS[name] } });
  }
  fireEvent.change(field(CONTACT_COPY.MESSAGE_LABEL), {
    target: { value: ANSWERS.message },
  });
}

function submitForm() {
  fireEvent.click(screen.getByRole("button", { name: CONTACT_COPY.SUBMIT }));
}

describe("ContactForm", () => {
  it("labels every field and marks it required", () => {
    render(<ContactForm />);
    for (const { label, placeholder } of CONTACT_FIELDS) {
      expect(field(label)).toBeRequired();
      expect(field(label)).toHaveAttribute("placeholder", placeholder);
    }
    expect(field(CONTACT_COPY.MESSAGE_LABEL)).toHaveAttribute(
      "maxlength",
      String(CONTACT_LIMITS.MESSAGE_MAX)
    );
  });

  it("shows linked errors and focuses the first invalid field", async () => {
    render(<ContactForm />);
    submitForm();

    const name = field(CONTACT_FIELDS[0]!.label);
    const error = await screen.findByText(CONTACT_ERRORS.fullName);
    expect(name).toHaveAttribute("aria-invalid", "true");
    expect(name).toHaveAttribute("aria-describedby", error.id);
    expect(name).toHaveFocus();
  });

  it("confirms a valid message and clears the form", async () => {
    const send = vi.fn(async () => {});
    render(<ContactForm send={send} />);
    fillForm();
    fireEvent.click(screen.getByRole("checkbox"));
    submitForm();

    expect(await screen.findByText(CONTACT_COPY.SENT)).toBeInTheDocument();
    expect(send).toHaveBeenCalledWith({
      ...ANSWERS,
      message: "Where is my recent order?",
      consent: true,
    });
    expect(field(CONTACT_COPY.MESSAGE_LABEL)).toHaveValue("");
  });

  it("alerts the user when sending fails", async () => {
    render(<ContactForm send={() => Promise.reject(new Error("offline"))} />);
    fillForm();
    submitForm();
    expect(await screen.findByRole("alert")).toHaveTextContent(
      CONTACT_COPY.FAILED
    );
  });
});

describe("ContactDetailsCard", () => {
  it("lists every channel and links phone and email", () => {
    render(<ContactDetailsCard />);
    for (const { label, lines } of CONTACT_CHANNELS) {
      expect(screen.getByText(label)).toBeInTheDocument();
      expect(screen.getByText(lines[0]!)).toBeInTheDocument();
    }
    expect(
      screen.getByRole("link", { name: new RegExp(CONTACT_DETAILS.EMAIL) })
    ).toHaveAttribute("href", `mailto:${CONTACT_DETAILS.EMAIL}`);
    expect(
      screen
        .getAllByRole("link")
        .some((link) => link.getAttribute("href")?.startsWith("tel:"))
    ).toBe(true);
  });

  it("opens external links safely in the social list", () => {
    render(<ContactDetailsCard />);
    const list = screen.getByRole("list", { name: CONTACT_COPY.SOCIAL_LABEL });
    for (const link of within(list).getAllByRole("link")) {
      expect(link).toHaveAccessibleName();
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(link.querySelector("svg.lucide")).not.toBeNull();
    }
  });
});

describe("ContactPage integration", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState(useCartStore.getInitialState(), true);
    useWishlistStore.setState(useWishlistStore.getInitialState(), true);
    render(<ContactPage />);
  });

  it("renders the Figma 81:5060 headings and quick facts", () => {
    const main = within(screen.getByRole("main"));
    expect(main.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Contact Us."
    );
    for (const name of [
      "We’re Here to Help",
      "Get in Touch Directly",
      "Send Us a Message",
    ]) {
      expect(main.getByRole("heading", { name })).toBeInTheDocument();
    }
    expect(main.getAllByRole("term")).toHaveLength(CONTACT_FACTS.length);
  });

  it("uses Labiso copy only", () => {
    expect(screen.getByRole("main").textContent).not.toMatch(OFF_BRAND_COPY);
  });

  it("gives every control a pointer cursor", () => {
    const main = screen.getByRole("main");
    for (const control of main.querySelectorAll(
      "a, button, input[type=checkbox]"
    )) {
      expect(control).toHaveClass("cursor-pointer");
    }
  });

  it("has a skip link, the shared header and no breadcrumb", () => {
    expect(
      screen.getByRole("link", { name: CONTACT_COPY.SKIP_TO_CONTENT })
    ).toHaveAttribute("href", `#${CONTACT_IDS.MAIN_CONTENT}`);
    expect(screen.getByRole("main")).toHaveAttribute(
      "id",
      CONTACT_IDS.MAIN_CONTENT
    );
    const nav = screen.getByRole("navigation", {
      name: HEADER_COPY.CATEGORY_NAV_ARIA,
    });
    expect(within(nav).getAllByRole("link")).toHaveLength(
      NAV_CATEGORIES.length
    );
    expect(
      screen.queryByRole("navigation", { name: "Breadcrumb" })
    ).not.toBeInTheDocument();
  });
});

describe("Footer Contact link", () => {
  it("opens the Contact page and leaves the other links unchanged", () => {
    render(<LandingFooter />);
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "/contact"
    );
    expect(screen.getByRole("link", { name: "FAQ" })).toHaveAttribute(
      "href",
      LANDING_ROUTES.FAQ
    );
  });
});

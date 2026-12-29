import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useCartStore } from "@/modules/cart/cart-store";
import { useWishlistStore } from "@/modules/customers/wishlist-store";
import { LandingFooter } from "@/modules/landing/components/LandingFooter";
import { HEADER_COPY, LANDING_ROUTES } from "@/modules/landing/constants";
import { NAV_CATEGORIES } from "@/modules/landing/data";
import { FaqAccordionItem } from "../components/FaqAccordionItem";
import { FaqPage } from "../components/FaqPage";
import { FAQ_COPY, FAQ_IDS, FAQ_SEARCH } from "../constants";
import { FAQ_ITEMS } from "../data";

const FIGMA_QUESTIONS = [
  "What is Labiso?",
  "How do I create an account?",
  "How can I buy an item?",
  "How do I become a seller?",
  "Are the products new or pre-loved?",
  "How can I track my order?",
];
const [FIRST, SECOND] = FAQ_ITEMS;
const UNSAFE_COPY = '<img src=x onerror="alert(1)">';

function getMain() {
  return within(screen.getByRole("main"));
}

function getQuestion(name: string) {
  return getMain().getByRole("button", { name });
}

function getSearch() {
  return getMain().getByRole("searchbox", { name: FAQ_COPY.SEARCH_LABEL });
}

describe("FaqAccordionItem", () => {
  it("links the trigger to its answer panel", () => {
    render(
      <FaqAccordionItem item={FIRST!} isOpen onToggle={vi.fn()} />
    );
    const trigger = screen.getByRole("button", { name: FIRST!.question });
    const panel = screen.getByRole("region", { name: FIRST!.question });

    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(trigger).toHaveAttribute("aria-controls", panel.id);
    expect(trigger).toHaveClass("cursor-pointer");
    expect(panel).toBeVisible();
    expect(trigger.querySelector("svg.lucide")).toHaveAttribute(
      "aria-hidden",
      "true"
    );
  });

  it("hides a closed answer and reports the toggled id", () => {
    const onToggle = vi.fn();
    const { container } = render(
      <FaqAccordionItem item={FIRST!} isOpen={false} onToggle={onToggle} />
    );
    const trigger = screen.getByRole("button", { name: FIRST!.question });

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    const panelId = trigger.getAttribute("aria-controls")!;
    expect(container.querySelector(`#${panelId}`)).not.toBeVisible();
    fireEvent.click(trigger);
    expect(onToggle).toHaveBeenCalledWith(FIRST!.id);
  });

  it("renders markup as plain text", () => {
    const { container } = render(
      <FaqAccordionItem
        item={{ ...FIRST!, answer: [UNSAFE_COPY] }}
        isOpen
        onToggle={vi.fn()}
      />
    );
    expect(screen.getByText(UNSAFE_COPY)).toBeInTheDocument();
    expect(container.querySelector("img")).toBeNull();
  });
});

describe("FaqPage integration", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState(useCartStore.getInitialState(), true);
    useWishlistStore.setState(useWishlistStore.getInitialState(), true);
    render(<FaqPage />);
  });

  it("renders the Figma 80:4244 content", () => {
    expect(getMain().getByRole("heading", { level: 1 })).toHaveTextContent(
      "Got Questions? We’re Here to Help."
    );
    expect(getMain().getByText("Concierge & Support")).toBeInTheDocument();
    const section = getMain().getByRole("region", {
      name: "Popular Questions",
    });
    expect(
      within(section)
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent)
    ).toEqual(FIGMA_QUESTIONS);
  });

  it("opens the first answer and moves to another on click", () => {
    expect(getQuestion(FIRST!.question)).toHaveAttribute(
      "aria-expanded",
      "true"
    );
    fireEvent.click(getQuestion(SECOND!.question));
    expect(getQuestion(SECOND!.question)).toHaveAttribute(
      "aria-expanded",
      "true"
    );
    expect(getQuestion(FIRST!.question)).toHaveAttribute(
      "aria-expanded",
      "false"
    );
  });

  it("filters questions while typing", () => {
    expect(getSearch()).toHaveAttribute(
      "maxlength",
      String(FAQ_SEARCH.MAX_LENGTH)
    );
    fireEvent.change(getSearch(), { target: { value: "track my order" } });

    expect(getMain().getAllByRole("heading", { level: 3 })).toHaveLength(1);
    expect(getQuestion("How can I track my order?")).toHaveAttribute(
      "aria-expanded",
      "true"
    );
    expect(getMain().getByRole("status")).toHaveTextContent("1 question found");
  });

  it("shows an empty state that clears the search and refocuses the input", () => {
    fireEvent.change(getSearch(), { target: { value: "zzzz" } });
    expect(getMain().getByText(FAQ_COPY.EMPTY_TITLE)).toBeInTheDocument();

    const clear = getMain().getByRole("button", {
      name: FAQ_COPY.CLEAR_SEARCH,
    });
    expect(clear).toHaveClass("cursor-pointer");
    fireEvent.click(clear);

    expect(getSearch()).toHaveValue("");
    expect(getSearch()).toHaveFocus();
    expect(getMain().getAllByRole("heading", { level: 3 })).toHaveLength(
      FIGMA_QUESTIONS.length
    );
  });

  it("has a skip link, the shared header and no breadcrumb", () => {
    expect(
      screen.getByRole("link", { name: FAQ_COPY.SKIP_TO_CONTENT })
    ).toHaveAttribute("href", `#${FAQ_IDS.MAIN_CONTENT}`);
    expect(screen.getByRole("main")).toHaveAttribute(
      "id",
      FAQ_IDS.MAIN_CONTENT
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

describe("Footer FAQ link", () => {
  it("opens the FAQ page and leaves the other links unchanged", () => {
    render(<LandingFooter />);

    expect(screen.getByRole("link", { name: "FAQ" })).toHaveAttribute(
      "href",
      "/faq"
    );
    expect(screen.getByRole("link", { name: "Fees" })).toHaveAttribute(
      "href",
      LANDING_ROUTES.FEES
    );
  });
});

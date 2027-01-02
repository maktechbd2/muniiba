import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { chooseSelectOption } from "@/shared/ui/choose-select-option";
import { MyListingsPage } from "../components/MyListingsPage";
import { DEMO_LISTINGS } from "../data";
import { useListingsStore } from "../listings-store";
import {
  filterListings,
  formatListingMeta,
  getDiscountPercent,
  getListingCategories,
  parseListingForm,
  toListingFormValues,
} from "../listings-utils";
import { listingSchema } from "../schema";

const FIGMA_LISTING_COUNT = 12;
const FIRST = DEMO_LISTINGS[0]!;

function openDialog(name: string, role: "dialog" | "alertdialog") {
  fireEvent.click(screen.getAllByRole("button", { name })[0]!);
  return within(screen.getByRole(role));
}

function filterBy(category: string) {
  chooseSelectOption("Sort by:", category);
}

beforeEach(() => useListingsStore.getState().reset());

describe("MyListingsPage", () => {
  it("renders the 12 listings from Figma 206:8809", () => {
    render(<MyListingsPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "My Listings" })
    ).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(FIGMA_LISTING_COUNT);
    expect(screen.getByText("New with Tags")).toBeInTheDocument();
    expect(screen.getAllByText("20% OFF")).toHaveLength(3);
  });

  it("filters by category", () => {
    render(<MyListingsPage />);
    filterBy("Tops");
    expect(screen.getAllByRole("article")).toHaveLength(5);
  });

  it("deletes a listing and offers a way back when the filter is empty", () => {
    render(<MyListingsPage />);
    filterBy("Abayas");
    const dialog = openDialog("Delete Multicolor Abayas", "alertdialog");
    fireEvent.click(dialog.getByRole("button", { name: "Delete Listing" }));
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Show all listings" }));
    expect(screen.getAllByRole("article")).toHaveLength(FIGMA_LISTING_COUNT - 1);
  });

  it("validates and saves edits", () => {
    render(<MyListingsPage />);
    const dialog = openDialog("Edit Multicolor Abayas", "dialog");
    const title = dialog.getByLabelText("Title");
    fireEvent.change(title, { target: { value: "" } });
    fireEvent.click(dialog.getByRole("button", { name: "Save Changes" }));
    expect(dialog.getByText("Enter a title.")).toBeInTheDocument();

    fireEvent.change(title, { target: { value: "Silk Abaya" } });
    fireEvent.click(dialog.getByRole("button", { name: "Save Changes" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByText("Silk Abaya")).toBeInTheDocument();
  });

  it("links to add a listing when there are none", () => {
    render(<MyListingsPage listings={[]} />);
    expect(
      screen.getByRole("link", { name: "Add New Listing" })
    ).toHaveAttribute("href", "/account/add-listing");
  });
});

describe("listings utils", () => {
  it("computes discounts", () => {
    expect(getDiscountPercent({ ...FIRST, priceMinor: 8000, compareAtMinor: 10000 })).toBe(20);
    expect(getDiscountPercent({ ...FIRST, compareAtMinor: null })).toBe(0);
    expect(getDiscountPercent({ ...FIRST, priceMinor: 100, compareAtMinor: 100 })).toBe(0);
  });

  it("formats and filters", () => {
    expect(formatListingMeta(FIRST)).toBe("Size: M. Category: Abayas");
    expect(getListingCategories(DEMO_LISTINGS)).toEqual([
      "Abayas",
      "Dresses",
      "Hijabs",
      "Tops",
    ]);
    expect(filterListings(DEMO_LISTINGS, "")).toHaveLength(FIGMA_LISTING_COUNT);
  });

  it("parses the edit form", () => {
    const values = toListingFormValues(FIRST);
    expect(parseListingForm(FIRST, values)).toEqual({ listing: FIRST });
    expect(
      parseListingForm(FIRST, { ...values, compareAt: "1" })
    ).toHaveProperty("errors.compareAt");
  });

  it("validates demo listings", () => {
    for (const listing of DEMO_LISTINGS) {
      expect(listingSchema.safeParse(listing).success).toBe(true);
    }
  });
});

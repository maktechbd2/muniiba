import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { chooseSelectOption } from "@/shared/ui/choose-select-option";
import {
  buildListingFromDraft,
  estimateEarnings,
  formatCharCount,
  movePhotoToFront,
  validatePhotoFiles,
  validateStep,
} from "../add-listing-utils";
import { EMPTY_LISTING_DRAFT } from "../add-listing-data";
import { AddListingPage } from "../components/AddListingPage";
import { useListingsStore } from "../listings-store";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

function makeFile(name: string, type = "image/png", size = 10) {
  const file = new File(["x"], name, { type });
  Object.defineProperty(file, "size", { value: size });
  return file;
}

function upload(...files: File[]) {
  fireEvent.change(screen.getByLabelText("Add product photo"), {
    target: { files },
  });
}

function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}

function fill(label: string, value: string) {
  const field = screen.getByLabelText(label);
  if (field.getAttribute("role") === "combobox") {
    chooseSelectOption(label, label === "Condition" ? "Like New" : value);
    return;
  }
  fireEvent.change(field, { target: { value } });
}

beforeEach(() => {
  push.mockReset();
  useListingsStore.getState().reset();
  let count = 0;
  URL.createObjectURL = vi.fn(() => `blob:photo-${(count += 1)}`);
  URL.revokeObjectURL = vi.fn();
});

describe("AddListingPage", () => {
  it("requires a photo before continuing", () => {
    render(<AddListingPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Add New Listing" })
    ).toBeInTheDocument();
    expect(screen.getByText("Clearly show any flaws")).toBeInTheDocument();
    click("Continue");
    expect(screen.getByRole("alert")).toHaveTextContent("Add at least one photo.");
  });

  it("previews, reorders and removes photos", () => {
    render(<AddListingPage />);
    upload(makeFile("a.png"), makeFile("b.png"));
    expect(screen.getAllByRole("img")).toHaveLength(2);
    click("Make photo 2 the cover");
    expect(screen.getAllByRole("img")[0]).toHaveAttribute("src", "blob:photo-2");
    click("Remove photo 1");
    expect(screen.getAllByRole("img")).toHaveLength(1);
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:photo-2");
  });

  it("walks through every step and publishes", () => {
    render(<AddListingPage />);
    upload(makeFile("a.png"));
    click("Continue");

    click("Continue");
    expect(screen.getByText("Enter a title.")).toBeInTheDocument();
    fill("Product title", "Black Abaya");
    expect(screen.getByText("11/60 characters")).toBeInTheDocument();
    fill("Description", "Gently worn.");
    click("Continue");

    fireEvent.click(screen.getByRole("radio", { name: "Abayas" }));
    click("Back");
    expect(screen.getByLabelText("Product title")).toHaveValue("Black Abaya");
    click("Continue");
    click("Continue");

    fill("Size", "M");
    fill("Condition", "likeNew");
    click("Continue");

    fill("Listing price (USD)", "250");
    expect(screen.getAllByText("$250.00")).toHaveLength(2);
    click("Publish");

    expect(useListingsStore.getState().created[0]).toMatchObject({
      title: "Black Abaya",
      sizes: ["M"],
      category: "Abayas",
      condition: "likeNew",
      priceMinor: 25000,
      imageSrc: "blob:photo-1",
    });
    expect(push).toHaveBeenCalledWith("/account/listings");
  });
});

describe("add listing utils", () => {
  it("validates photo files", () => {
    expect(validatePhotoFiles([makeFile("a.gif", "image/gif")], 0).error).toBeTruthy();
    expect(
      validatePhotoFiles([makeFile("a.png", "image/png", 6 * 1024 * 1024)], 0).error
    ).toBeTruthy();
    const result = validatePhotoFiles([makeFile("a.png"), makeFile("b.png")], 7);
    expect(result.accepted).toHaveLength(1);
    expect(result.error).toBe("You can add up to 8 photos.");
  });

  it("moves a photo to the front", () => {
    const photos = [
      { id: "a", url: "a" },
      { id: "b", url: "b" },
    ];
    expect(movePhotoToFront(photos, "b")[0]?.id).toBe("b");
  });

  it("estimates earnings", () => {
    expect(estimateEarnings("250", 10)).toEqual({
      priceMinor: 25000,
      commissionMinor: 2500,
      earningsMinor: 22500,
    });
    expect(estimateEarnings("abc", 10).priceMinor).toBe(0);
  });

  it("validates steps and formats counts", () => {
    expect(validateStep("category", EMPTY_LISTING_DRAFT).category).toBeTruthy();
    expect(buildListingFromDraft(EMPTY_LISTING_DRAFT, "id")).toBeNull();
    expect(formatCharCount(5, 1000)).toBe("5/1,000 characters");
  });
});

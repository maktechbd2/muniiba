import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { FollowingPage } from "../components/FollowingPage";
import { DEMO_FOLLOWED_SELLERS } from "../data";
import {
  formatFollowerCount,
  formatListingCount,
  formatSellerRating,
  getSellerInitials,
  getVisibleFollowerCount,
} from "../following-utils";
import { useFollowingStore } from "../following-store";
import { followedSellerSchema } from "../schema";

const FIGMA_SELLER_COUNT = 20;
const FIRST_SELLER = DEMO_FOLLOWED_SELLERS[0]!;

function getFirstCard() {
  return within(screen.getAllByRole("article")[0]!);
}

beforeEach(() => useFollowingStore.getState().reset());

describe("FollowingPage", () => {
  it("renders the heading and the 20 seller cards from Figma 202:6308", () => {
    render(<FollowingPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Following" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Keep up with the sellers and shops you love.")
    ).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(FIGMA_SELLER_COUNT);
    expect(getFirstCard().getByText("NC")).toBeInTheDocument();
    expect(getFirstCard().getByText("2.4k followers")).toBeInTheDocument();
    expect(getFirstCard().getByText("34 listings")).toBeInTheDocument();
    expect(
      getFirstCard().getByRole("link", { name: "View shop Noor Collection" })
    ).toHaveAttribute("href", "/shop-preview");
  });

  it("unfollows a seller and allows following again", () => {
    render(<FollowingPage sellers={[{ ...FIRST_SELLER, followers: 968 }]} />);
    fireEvent.click(
      screen.getByRole("button", { name: "Following Noor Collection" })
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      "Unfollowed Noor Collection"
    );
    expect(screen.getByText("967 followers")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Follow Noor Collection" })
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      "Now following Noor Collection"
    );
    expect(screen.getByText("968 followers")).toBeInTheDocument();
  });

  it("hides sellers unfollowed on an earlier visit", () => {
    useFollowingStore.getState().toggle(FIRST_SELLER.id);
    render(<FollowingPage />);
    expect(screen.getAllByRole("article")).toHaveLength(FIGMA_SELLER_COUNT - 1);
  });

  it("shows an empty state", () => {
    render(<FollowingPage sellers={[]} />);
    expect(
      screen.getByRole("link", { name: "Discover sellers" })
    ).toHaveAttribute("href", "/sellers");
  });
});

describe("following utils", () => {
  it("formats seller details", () => {
    expect(getSellerInitials("Atelier Hana")).toBe("AH");
    expect(formatSellerRating(5)).toBe("5.0");
    expect(formatFollowerCount(2400)).toBe("2.4k followers");
    expect(formatFollowerCount(1)).toBe("1 follower");
    expect(formatListingCount(1)).toBe("1 listing");
    expect(getVisibleFollowerCount(0, false)).toBe(0);
  });

  it("validates demo sellers", () => {
    for (const seller of DEMO_FOLLOWED_SELLERS) {
      expect(followedSellerSchema.safeParse(seller).success).toBe(true);
    }
    expect(
      followedSellerSchema.safeParse({ ...FIRST_SELLER, rating: 6 }).success
    ).toBe(false);
  });
});

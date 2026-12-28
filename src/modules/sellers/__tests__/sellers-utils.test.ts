import { describe, expect, it } from "vitest";
import { SELLERS_PAGE_COPY, SELLERS_PAGE_COUNTS } from "../constants";
import { SELLER_DIRECTORY_LIST } from "../data";
import { sanitizeSellerSearchQuery, sellerSearchSchema } from "../schema";
import {
  buildActiveSellerFilterSummary,
  filterSellerDirectory,
  formatFollowAnnouncement,
  formatSellerPiecesMeta,
  toggleSellerIdInSet,
} from "../utils";

describe("seller search sanitization & schema validation", () => {
  it("strips HTML tags, control characters, and redundant spaces", () => {
    expect(
      sanitizeSellerSearchQuery("<script>alert(1)</script>   Modern\u0000 Closet  ")
    ).toBe("alert(1) Modern Closet");
  });

  it("caps search queries to MAX_QUERY_LENGTH", () => {
    const oversized = "a".repeat(SELLERS_PAGE_COUNTS.MAX_QUERY_LENGTH + 40);
    expect(sanitizeSellerSearchQuery(oversized)).toHaveLength(
      SELLERS_PAGE_COUNTS.MAX_QUERY_LENGTH
    );
    expect(sellerSearchSchema.safeParse({ query: oversized }).success).toBe(
      false
    );
  });
});

describe("seller directory utilities & data integrity", () => {
  it("exposes exactly 12 sellers matching the 3x4 Figma 81:6799 grid", () => {
    expect(SELLER_DIRECTORY_LIST).toHaveLength(
      SELLERS_PAGE_COUNTS.TOTAL_SELLERS
    );
    expect(
      new Set(SELLER_DIRECTORY_LIST.map((seller) => seller.id)).size
    ).toBe(SELLERS_PAGE_COUNTS.TOTAL_SELLERS);
  });

  it("formats singular and plural seller piece metadata cleanly", () => {
    expect(formatSellerPiecesMeta(1, "London")).toBe("1 piece · London");
    expect(formatSellerPiecesMeta(38, "London")).toBe("38 pieces · London");
  });

  it("toggles seller IDs immutably in a ReadonlySet", () => {
    const initial = new Set<string>();
    const added = toggleSellerIdInSet(initial, "seller-1");
    expect(initial.size).toBe(0);
    expect(added.has("seller-1")).toBe(true);

    const removed = toggleSellerIdInSet(added, "seller-1");
    expect(added.has("seller-1")).toBe(true);
    expect(removed.has("seller-1")).toBe(false);
  });

  it("filters sellers by search query, category slug, or both", () => {
    const all = filterSellerDirectory(SELLER_DIRECTORY_LIST, {
      query: "",
      categorySlug: null,
    });
    expect(all).toHaveLength(SELLERS_PAGE_COUNTS.TOTAL_SELLERS);

    const byCity = filterSellerDirectory(SELLER_DIRECTORY_LIST, {
      query: "london",
      categorySlug: null,
    });
    expect(byCity).toHaveLength(SELLERS_PAGE_COUNTS.TOTAL_SELLERS);

    const byCategory = filterSellerDirectory(SELLER_DIRECTORY_LIST, {
      query: "",
      categorySlug: "abayas",
    });
    expect(byCategory.length).toBeGreaterThan(0);
    expect(
      byCategory.every((seller) => seller.categorySlugs.includes("abayas"))
    ).toBe(true);

    const noMatches = filterSellerDirectory(SELLER_DIRECTORY_LIST, {
      query: "nonexistent-boutique-xyz",
      categorySlug: null,
    });
    expect(noMatches).toHaveLength(0);
  });

  it("builds filter summary strings and accessible follow announcements", () => {
    expect(buildActiveSellerFilterSummary("London", "Abayas")).toBe(
      '"London" · Abayas'
    );
    expect(buildActiveSellerFilterSummary("", "Dresses")).toBe("Dresses");
    expect(
      formatFollowAnnouncement({
        sellerName: "The Modern Closet",
        isNowFollowing: true,
      })
    ).toBe(`${SELLERS_PAGE_COPY.FOLLOW_ANNOUNCEMENT_FOLLOWED} The Modern Closet`);
    expect(
      formatFollowAnnouncement({
        sellerName: "The Modern Closet",
        isNowFollowing: false,
      })
    ).toBe(
      `${SELLERS_PAGE_COPY.FOLLOW_ANNOUNCEMENT_UNFOLLOWED} The Modern Closet`
    );
    expect(formatFollowAnnouncement(null)).toBe("");
  });
});

import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AbayasDetailsPage } from "../components/AbayasDetailsPage";
import {
  ABAYA_DETAILS_COPY,
  ABAYA_DETAILS_COUNTS,
  ABAYA_DETAILS_IDS,
  ABAYA_DETAILS_ROUTES,
} from "../constants";
import { ABAYA_GARMENT_SPECS } from "../data";
import { resolveAbayaDetailBySlug } from "../utils";

describe("AbayasDetailsPage integration", () => {
  const defaultProduct = resolveAbayaDetailBySlug(
    "abaya-traditional-fashion-outfit-a-1"
  );

  it("renders breadcrumb, gallery, title, rating, price, all 9 specs, seller card, and both 5-card shelves", () => {
    render(<AbayasDetailsPage product={defaultProduct} />);

    expect(
      screen.getByRole("link", { name: ABAYA_DETAILS_COPY.SKIP_TO_CONTENT })
    ).toHaveAttribute("href", `#${ABAYA_DETAILS_IDS.MAIN_CONTENT}`);

    const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(within(breadcrumb).getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      ABAYA_DETAILS_ROUTES.HOME
    );
    expect(
      within(breadcrumb).getByRole("link", { name: "Abayas" })
    ).toHaveAttribute("href", ABAYA_DETAILS_ROUTES.ABAYAS);

    expect(
      screen.getByRole("heading", { level: 1, name: defaultProduct.title })
    ).toBeInTheDocument();
    expect(screen.getByText(ABAYA_DETAILS_COPY.CONDITION_BADGE)).toBeInTheDocument();
    expect(screen.getByText(ABAYA_DETAILS_COPY.SPECS_HEADING)).toBeInTheDocument();

    for (const spec of ABAYA_GARMENT_SPECS) {
      expect(screen.getByText(spec.label)).toBeInTheDocument();
      expect(screen.getByText(spec.value)).toBeInTheDocument();
    }

    expect(
      screen.getByRole("link", { name: ABAYA_DETAILS_COPY.VIEW_SHOP_CTA })
    ).toHaveAttribute("href", ABAYA_DETAILS_ROUTES.SHOP_PREVIEW);

    const moreSection = document.getElementById(
      ABAYA_DETAILS_IDS.MORE_FROM_SELLER
    );
    expect(moreSection).not.toBeNull();
    if (moreSection) {
      expect(within(moreSection).getAllByRole("article")).toHaveLength(
        ABAYA_DETAILS_COUNTS.RECOMMENDATION_CARDS
      );
    }

    const alsoLikeSection = document.getElementById(
      ABAYA_DETAILS_IDS.YOU_MIGHT_ALSO_LIKE
    );
    expect(alsoLikeSection).not.toBeNull();
    if (alsoLikeSection) {
      expect(within(alsoLikeSection).getAllByRole("article")).toHaveLength(
        ABAYA_DETAILS_COUNTS.RECOMMENDATION_CARDS
      );
    }
  });

  it("supports thumbnail swap, color/size selection, disabled XXL, quantity stepper, Add to Bag, Like, and Message Seller modal", () => {
    render(<AbayasDetailsPage product={defaultProduct} />);

    // Thumbnail swap
    const thumbButtons = screen.getAllByRole("button", {
      name: /View product photo/i,
    });
    const secondThumb = thumbButtons[1];
    expect(secondThumb).toBeDefined();
    if (!secondThumb) {
      throw new Error("Expected second gallery thumbnail button.");
    }
    fireEvent.click(secondThumb);
    expect(secondThumb).toHaveAttribute("aria-pressed", "true");

    // Color swatch switch
    const oliveSwatch = screen.getByRole("button", {
      name: /Select color Rich Olive/i,
    });
    fireEvent.click(oliveSwatch);
    expect(screen.getByText("Rich Olive")).toBeInTheDocument();

    // Size switch & XXL disabled
    fireEvent.click(screen.getByRole("button", { name: /^L$/ }));
    expect(screen.getByText('L (58" Length)')).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^XXL$/ })).toBeDisabled();

    // Quantity stepper + Add to Bag
    fireEvent.click(
      screen.getByRole("button", {
        name: ABAYA_DETAILS_COPY.INCREASE_QTY_ARIA,
      })
    );
    expect(screen.getByText("02")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: ABAYA_DETAILS_COPY.ADD_TO_BAG_CTA })
    );
    expect(screen.getByRole("status")).toHaveTextContent(defaultProduct.title);

    // Like toggle
    const likeButton = screen.getByRole("button", {
      name: ABAYA_DETAILS_COPY.LIKE_CTA,
    });
    expect(likeButton).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(likeButton);
    expect(likeButton).toHaveAttribute("aria-pressed", "true");

    // Message Seller modal
    fireEvent.click(
      screen.getByRole("button", {
        name: ABAYA_DETAILS_COPY.MESSAGE_SELLER_CTA,
      })
    );
    const dialog = screen.getByRole("dialog", {
      name: ABAYA_DETAILS_COPY.MESSAGE_MODAL_TITLE,
    });
    expect(dialog).toBeInTheDocument();

    fireEvent.change(
      within(dialog).getByLabelText(ABAYA_DETAILS_COPY.MESSAGE_INPUT_LABEL),
      { target: { value: "Hello, can you share exact chest measurements?" } }
    );
    fireEvent.click(
      within(dialog).getByRole("button", {
        name: ABAYA_DETAILS_COPY.MESSAGE_SEND_CTA,
      })
    );
    expect(
      within(dialog).getByText(ABAYA_DETAILS_COPY.MESSAGE_SENT_CONFIRMATION)
    ).toBeInTheDocument();
    expect(
      within(dialog).getByRole("link", {
        name: ABAYA_DETAILS_COPY.MESSAGE_INBOX_CTA,
      })
    ).toHaveAttribute("href", "/login?next=%2Faccount%2Fmessages");
  });
});

export interface SellerDirectoryEntry {
  readonly id: string;
  readonly name: string;
  readonly specialty: string;
  readonly pieceCount: number;
  readonly city: string;
  readonly imageSrc: string;
  readonly href: string;
  readonly categorySlugs: readonly string[];
}

export interface SellerFilterCriteria {
  readonly query: string;
  readonly categorySlug: string | null;
}

export interface SellerFollowAnnouncement {
  readonly sellerName: string;
  readonly isNowFollowing: boolean;
}

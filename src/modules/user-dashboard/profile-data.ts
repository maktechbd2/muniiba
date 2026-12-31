import { DEMO_CREDENTIALS } from "./constants";

export interface ProfileFormValues {
  readonly fullName: string;
  readonly email: string;
  readonly phone: string;
  readonly location: string;
  readonly bio: string;
}

export interface ProfilePreviewValues {
  readonly name: string;
  readonly initials: string;
  readonly bio: string;
  readonly location: string;
  readonly rating: string;
  readonly followers: string;
  readonly listings: string;
  readonly isFollowing: boolean;
}

export const DEMO_REGISTERED_ON = "October 08, 2025";

export const DEMO_PROFILE_FORM: ProfileFormValues = {
  fullName: "Ayesha Rahman",
  email: "ayesha.rahman@example.com",
  phone: "+880 1712 345678",
  location: "",
  bio: "",
};

export const DEMO_PROFILE_PREVIEW: ProfilePreviewValues = {
  name: "Sarah Ahmed",
  initials: "SA",
  bio: "Curating timeless modest pieces with a focus on quality, comfort and thoughtful rewear.",
  location: "Brooklyn, New York",
  rating: "4.9",
  followers: "126",
  listings: "12",
  isFollowing: false,
};

export const DEMO_PROFILE_PASSWORD = DEMO_CREDENTIALS.password;

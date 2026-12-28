import type { Role } from "@/core/auth/rbac";

export type SocialAuthProvider = "google" | "apple";

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface AuthenticatedUserDto {
  userId: string;
  email: string;
  name: string;
  role: Role;
}

export interface LoginScreenCallbacks {
  onSubmitCredentials?: (values: LoginFormValues) => Promise<void>;
  onSocialAuth?: (provider: SocialAuthProvider) => Promise<void>;
  onSuccessRedirect?: (path: string) => void;
  redirectAfterLogin?: string;
}

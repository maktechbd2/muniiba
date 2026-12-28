import type { SocialAuthProvider } from "./types";

export interface SignUpFormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export interface RegisterCredentialsPayload {
  fullName: string;
  email: string;
  password: string;
}

export interface SignUpScreenCallbacks {
  onSubmitSignUp?: (payload: RegisterCredentialsPayload) => Promise<void>;
  onSocialAuth?: (provider: SocialAuthProvider) => Promise<void>;
  onSuccessRedirect?: (path: string) => void;
  redirectAfterSignUp?: string;
}

/**
 * Public API (Barrel) for the Auth module.
 */

export * from "./constants";
export * from "./types";
export * from "./dto";
export * from "./api";
export { useLoginForm } from "./hooks/useLoginForm";
export { BrandLogo } from "./components/BrandLogo";
export {
  SocialAuthButtons,
  type SocialAuthButtonsProps,
} from "./components/SocialAuthButtons";
export { AuthDivider } from "./components/AuthDivider";
export {
  PasswordInput,
  type PasswordInputProps,
} from "./components/PasswordInput";
export {
  LoginCredentialsForm,
  type LoginCredentialsFormProps,
} from "./components/LoginCredentialsForm";
export { LoginCard, type LoginCardProps } from "./components/LoginCard";
export { LoginScreen } from "./components/LoginScreen";

export * from "./sign-up-constants";
export * from "./sign-up-types";
export * from "./sign-up-dto";
export * from "./sign-up-api";
export { useSignUpForm } from "./hooks/useSignUpForm";
export {
  SignUpPasswordInput,
  type SignUpPasswordInputProps,
} from "./components/SignUpPasswordInput";
export {
  SignUpTermsCheckbox,
  type SignUpTermsCheckboxProps,
} from "./components/SignUpTermsCheckbox";
export {
  SignUpCredentialsForm,
  type SignUpCredentialsFormProps,
} from "./components/SignUpCredentialsForm";
export { SignUpCard, type SignUpCardProps } from "./components/SignUpCard";
export { SignUpScreen } from "./components/SignUpScreen";

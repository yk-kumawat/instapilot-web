
import { createAuthClient } from "better-auth/react";
import { emailOTPClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL,
  plugins: [emailOTPClient()],
});

type EmailOTPMethods = {
  sendVerificationOTP: typeof authClient.emailOtp.sendVerificationOtp;
  verifyEmail: typeof authClient.emailOtp.verifyEmail;
  signInEmailOTP: typeof authClient.signIn.emailOtp;
};

type SendOtpArgs =
  Parameters<typeof authClient.emailOtp.sendVerificationOtp>[0];

type VerifyEmailArgs =
  Parameters<typeof authClient.emailOtp.verifyEmail>[0];

type SignInOtpArgs =
  Parameters<typeof authClient.signIn.emailOtp>[0];
import { APP_LINKS, appUrl } from "@/lib/app-links";

/** Where the account settings (and the Delete account action) live in the app. */
const ACCOUNT_SETTINGS = "/settings?section=account";

/**
 * Every destination the delete-account page links to, in one place.
 *
 * Deletion itself happens in the app: the API only accepts a request from a
 * signed-in user, so the web form's job is to get the visitor signed in and
 * onto Settings › Account rather than to submit anything on its own.
 */
export const DELETE_LINKS = {
  /** Anchor for the request form on this page. */
  form: "#request-form",
  /** Sign in, then land on Settings › Account. */
  signInToDelete: appUrl(`/login?next=${encodeURIComponent(ACCOUNT_SETTINGS)}`),
  /** Already signed in: straight to Settings › Account. */
  accountSettings: appUrl(ACCOUNT_SETTINGS),
  billingSettings: appUrl("/settings?section=billing"),
  privacyPolicy: APP_LINKS.privacy,
  /** Right of access: how to get a copy of your data. */
  dataCopy: "/legal-privacy-rights",
  contactSupport: "/support-developers-contact-us",
  accessibility: "/support-developers-accessibility-support",
  privacyGuides: APP_LINKS.safety,
} as const;

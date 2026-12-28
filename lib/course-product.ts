/**
 * What is sold, in one place.
 *
 * Polar sells it: the product, its price and the GitHub access it grants are
 * set in the Polar dashboard, and the buy button only links to its checkout.
 * The amount below is what the page shows, so it must match the Polar product.
 */
export const COURSE_PRODUCT = {
  /** Cents, for display. Must match the price of the Polar product. */
  amount: 14_900,
  currency: "usd",
  name: "Build a Bridge Agent — the repository",
  description:
    "Private access to the working system the course is written from: the Windows agent kit, the receiver, the sandbox with its ground truth, the tests, and the source and target specs.",
  /** Where access is granted. */
  repo: { owner: "3tdream-studio", name: "bridge-agent" },
} as const;

export const REPO_URL = `https://github.com/${COURSE_PRODUCT.repo.owner}/${COURSE_PRODUCT.repo.name}`;
/** GitHub's "copy this repository" link — works once the buyer has access. */
export const REPO_COPY_URL = `${REPO_URL}/generate`;

/** The free rig: the synthetic screen and the scorer, MIT, no account. It is
 *  what makes the course's central claim checkable before anyone pays. */
export const SANDBOX_URL = "https://github.com/3tdream/bridge-agent-sandbox";

/** "$149" — for display, from the same number the Polar product charges. */
export function priceLabel(): string {
  const whole = COURSE_PRODUCT.amount / 100;
  return `$${Number.isInteger(whole) ? whole : whole.toFixed(2)}`;
}

/** Polar Checkout Link for the product. After paying, the buyer connects their
 *  GitHub account on Polar's confirmation page (or later in Polar's customer
 *  portal) and Polar sends the invitation to the repository above. */
export const CHECKOUT_URL = "https://buy.polar.sh/polar_cl_HRXIMSz9oSPVkFaqlSOB5ue5A7bZx3w89rdrd2ADI2g";

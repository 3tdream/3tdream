import { ArrowRight } from "lucide-react";
import { CHECKOUT_URL } from "@/lib/course-product";

/**
 * Sends the buyer to the Polar checkout for the bridge-agent repository.
 * Polar holds the price, takes the payment and grants the GitHub access, so
 * this is a plain link: nothing about the sale passes through this site.
 */
export function BuyCourseButton({ label }: { label: string }) {
  return (
    <a
      href={CHECKOUT_URL}
      className="w-full inline-flex items-center justify-center gap-2 bg-ink text-paper border-2 border-ink px-6 py-3.5 font-bold hard-shadow-sm hover:bg-accent hover:border-accent transition-colors"
    >
      {label}
      <ArrowRight className="w-5 h-5" />
    </a>
  );
}

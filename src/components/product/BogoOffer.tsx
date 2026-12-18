import Link from "next/link";
import { BOGO_OFFER } from "@/lib/totals";

/** Promo strip shown at the top of every capsule and GHK-Cu Cream product page. */
export default function BogoOffer() {
  return (
    <div className="mb-6 rounded-sm border border-line-soft bg-wash px-4 py-3.5">
      <p className="text-[15px] font-semibold text-teal-dark">{BOGO_OFFER.title}</p>
      <p className="mt-0.5 text-[13.5px] text-muted">
        {BOGO_OFFER.detail}{" "}
        <Link href={BOGO_OFFER.href} className="font-semibold text-teal-dark underline underline-offset-2">
          Shop all capsules &rarr;
        </Link>
      </p>
    </div>
  );
}

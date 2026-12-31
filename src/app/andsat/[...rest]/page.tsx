import { notFound } from "next/navigation";

/** Any other /andsat address: ADSAT's own not-found page. */
export default function Missing() {
  notFound();
}

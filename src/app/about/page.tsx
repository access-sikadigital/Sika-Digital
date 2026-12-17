import { metadataFor } from "@/lib/metadata";
import { CopyPage } from "@/components/sections/CopyPage";

/* Copy: V2 trades copy for /about/ (config/copy-v2). */
export const metadata = metadataFor("about");

export default function AboutPage() {
  return <CopyPage route="/about/" />;
}

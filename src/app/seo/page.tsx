import { metadataFor } from "@/lib/metadata";
import { CopyPage } from "@/components/sections/CopyPage";

/* Copy: V2 trades copy for /seo/ (config/copy-v2). */
export const metadata = metadataFor("seo");

export default function Page() {
  return <CopyPage route="/seo/" />;
}

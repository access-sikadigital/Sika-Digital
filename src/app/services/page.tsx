import { metadataFor } from "@/lib/metadata";
import { CopyPage } from "@/components/sections/CopyPage";

/* Copy: V2 trades copy for /services/ (config/copy-v2). */
export const metadata = metadataFor("services");

export default function Page() {
  return <CopyPage route="/services/" />;
}

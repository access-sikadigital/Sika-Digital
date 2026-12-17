import { metadataFor } from "@/lib/metadata";
import { CopyPage } from "@/components/sections/CopyPage";

/* Copy: V2 trades copy for /facebook-ads/ (config/copy-v2). */
export const metadata = metadataFor("facebook-ads");

export default function Page() {
  return <CopyPage route="/facebook-ads/" />;
}

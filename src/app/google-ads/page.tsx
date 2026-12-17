import { metadataFor } from "@/lib/metadata";
import { CopyPage } from "@/components/sections/CopyPage";

/* Copy: V2 trades copy for /google-ads/ (config/copy-v2). */
export const metadata = metadataFor("google-ads");

export default function Page() {
  return <CopyPage route="/google-ads/" />;
}

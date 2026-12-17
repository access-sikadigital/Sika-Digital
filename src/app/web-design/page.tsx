import { metadataFor } from "@/lib/metadata";
import { CopyPage } from "@/components/sections/CopyPage";

/* Copy: V2 trades copy for /web-design/ (config/copy-v2). */
export const metadata = metadataFor("web-design");

export default function Page() {
  return <CopyPage route="/web-design/" />;
}

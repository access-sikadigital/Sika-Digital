import { metadataFor } from "@/lib/metadata";
import { CopyPage } from "@/components/sections/CopyPage";

/* Copy: V2 trades copy for /ai-automation/ (config/copy-v2). */
export const metadata = metadataFor("ai-automation");

export default function Page() {
  return <CopyPage route="/ai-automation/" />;
}

import { getAdsTxtContent } from "@/lib/admin/storage";

export async function GET() {
  const content = await getAdsTxtContent();
  return new Response(content || "# No ads.txt configured yet.\n", {
    headers: {
      "Content-Type": "text/plain",
    },
  });
}

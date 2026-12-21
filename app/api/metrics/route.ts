import { fail } from "@/services/ai";
import { getContext, getSummary } from "@/services/workspace";

export async function GET() {
  const context = await getContext();
  if (!context) return fail(401, "Please log in.");
  return Response.json(await getSummary(context));
}

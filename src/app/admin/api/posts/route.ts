import { NextResponse } from "next/server";
import { getSession } from "@/lib/admin/auth";
import { getPosts, createPost, generateSlug } from "@/lib/admin/storage";

export async function GET() {
  if (!(await getSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(await getPosts());
}

export async function POST(request: Request) {
  if (!(await getSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const slug = generateSlug(body.title);

  const post = await createPost({
    title: body.title,
    slug,
    content: body.content,
    excerpt: body.excerpt || body.content.slice(0, 150),
    image: body.image || "",
    published: body.published ?? true,
    scheduledAt: body.scheduledAt || null,
  });

  return NextResponse.json(post);
}

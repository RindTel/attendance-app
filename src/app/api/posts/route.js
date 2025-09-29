import { db } from "@/lib/db";
import { posts, users } from "@/models/schema";
import { verifyToken } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";

export async function POST(req) {
 
  const auth = req.headers.get("authorization");
  if (!auth) return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });

  const token = auth.split(" ")[1];
  const user = verifyToken(token);
  if (!user) return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });

  
  const { commitLink } = await req.json();
  if (!commitLink) return new Response(JSON.stringify({ error: "Commit link required" }), { status: 400 });

 
  await db.insert(posts).values({ userId: user.id, commitLink });

  return new Response(JSON.stringify({ success: true }), { status: 200 });
}

export async function GET(req) {
  
  const auth = req.headers.get("authorization");
  if (!auth) return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });

  const token = auth.split(" ")[1];
  const user = verifyToken(token);
  if (!user || user.role !== "admin") return new Response(JSON.stringify({ error: "Forbidden" }), { status: 403 });

 
  const allUsers = await db.select().from(users);

 
  const latestPosts = [];
  for (const u of allUsers) {
    const userPosts = await db.select().from(posts).where(eq(posts.userId, u.id)).orderBy(desc(posts.createdAt));
    if (userPosts.length > 0) {
      latestPosts.push({ username: u.username, commitLink: userPosts[0].commitLink, submittedAt: userPosts[0].createdAt });
    }
  }

  return new Response(JSON.stringify(latestPosts), { status: 200 });
}

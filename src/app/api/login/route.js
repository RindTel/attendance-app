import { db } from "@/lib/db";
import { users } from "@/models/schema";
import { comparePassword, generateToken } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function POST(req) {
  try {
    const { username, password } = await req.json();

    if (!username || !password) {
      return new Response(JSON.stringify({ error: "Username and password required" }), { status: 400 });
    }

   
    const existing = await db.select().from(users).where(eq(users.username, username));
    if (existing.length === 0) {
      return new Response(JSON.stringify({ error: "Invalid credentials" }), { status: 401 });
    }

    const user = existing[0];

    
    const match = await comparePassword(password, user.password);
    if (!match) {
      return new Response(JSON.stringify({ error: "Invalid credentials" }), { status: 401 });
    }


    const token = generateToken({ id: user.id, username: user.username, role: user.role });

    return new Response(JSON.stringify({ token }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
  }
}

import { db } from "@/lib/db";
import { users } from "@/models/schema";
import { hashPassword, generateToken } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function POST(req) {
  try {
    const { username, password } = await req.json();

    if (!username || !password) {
      return new Response(JSON.stringify({ error: "Username and password required" }), { status: 400 });
    }

    
    const existing = await db.select().from(users).where(eq(users.username, username));
    if (existing.length > 0) {
      return new Response(JSON.stringify({ error: "Username already exists" }), { status: 400 });
    }

    
    const hashedPassword = await hashPassword(password);

    
    const result = await db.insert(users).values({
      username,
      password: hashedPassword,
      role: "user",
    });

    
    const newUser = { id: result.insertId, username, role: "user" };

    
    const token = generateToken(newUser);

    return new Response(JSON.stringify({ token }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
  }
}

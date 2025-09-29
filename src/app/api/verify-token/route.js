import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "your_jwt_secret";

export async function POST(req) {
  try {
    const { token } = await req.json();
    if (!token) return NextResponse.json({ user: null });

    
    const decoded = jwt.verify(token, SECRET);

    
    return NextResponse.json({ user: decoded });
  } catch (err) {
    return NextResponse.json({ user: null });
  }
}

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { User } from "@/app/model/user";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    // Parse request body
    const { email, password }: { email: string; password: string } = await req.json();

    const hashPassword = await bcrypt.hash(password, 10)

    await User.findOneAndUpdate({email}, { password: hashPassword });

    return NextResponse.json({ message: "Password set successfully!" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

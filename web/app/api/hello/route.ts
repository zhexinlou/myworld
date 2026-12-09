import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    let t = new Date();
    return NextResponse.json({ message: "Hello, World!", time: t.toISOString() });
}
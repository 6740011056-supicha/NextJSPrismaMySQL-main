import { prisma } from "@/app/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      include: { author: true },
      orderBy: { id: "desc" },
    });
    return NextResponse.json(posts);
  } catch (error) {
    return NextResponse.json({ error: "ดึงข้อมูลล้มเหลว" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // บังคับแปลง authorId เป็นตัวเลข (Number)
    const post = await prisma.post.create({
      data: {
        title: body.title,
        content: body.content || "",
        authorId: Number(body.authorId), 
      },
      include: { author: true }
    });

    return NextResponse.json(post);
  } catch (error: any) {
    console.error("Prisma Error:", error);
    return NextResponse.json({ error: "ไม่สามารถบันทึกข้อมูลลง Database ได้" }, { status: 500 });
  }
}
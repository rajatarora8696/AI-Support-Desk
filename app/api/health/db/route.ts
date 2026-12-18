import { NextResponse } from "next/server";
import { connectMongoDB } from "@/lib/mongodb";
import { prisma } from "@/lib/prisma";
import { redis } from "@/lib/redis";

// export const runtime = "nodejs";

export async function GET() {
  try {
    // 1. Check MongoDB
    await connectMongoDB();

    // 2. Check PostgreSQL
    await prisma.$queryRaw`SELECT 1`;

    // 3. Check Redis
    const redisStatus = await redis.ping();

    return NextResponse.json({
      success: true,
      message: "All databases connected successfully",
      databases: {
        mongodb: "connected",
        postgresql: "connected",
        redis: redisStatus === "PONG" ? "connected" : "error",
      },
    });
  } catch (error) {
    console.error("Database health check failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Database connection failed",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
// import { NextResponse } from "next/server";
import { connectMongoDB } from "@/lib/mongodb";
import { prisma } from "@/lib/prisma";
import { redis } from "@/lib/redis";

import { NextRequest, NextResponse } from "next/server";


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

// export async function registerUser(data: RegisterInput) {
//   // Connect to MongoDB
//   await connectMongoDB();

//   // Check whether the email already exists
//   const existingUser = await User.findOne({
//     email: data.email.toLowerCase(),
//   });

//   if (existingUser) {
//     throw new Error("Email already registered");
//   }

//   // Hash the password before saving
//   const hashedPassword = await bcrypt.hash(data.password, 12);

//   // Create new user
//   const user = await User.create({
//     name: data.name,
//     email: data.email.toLowerCase(),
//     password: hashedPassword,
//     role: "customer",
//   });

//   // Never return the password to the API caller
//   return {
//     id: user._id.toString(),
//     name: user.name,
//     email: user.email,
//     role: user.role,
//     createdAt: user.createdAt,
//   };
// }
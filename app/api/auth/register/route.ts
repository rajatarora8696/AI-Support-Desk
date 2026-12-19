
import { NextRequest, NextResponse } from "next/server";
import { registerSchema } from "@/validation/auth.validation";
import { registerUser } from "@/service/auth.service";

// export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    // Read incoming JSON data
    const body = await request.json();

    // Validate request data
    const validation = registerSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          errors: validation.error.flatten(),
        },
        { status: 400 }
      );
    }

    // Register user
    const user = await registerUser(validation.data);

    return NextResponse.json(
      {
        success: true,
        message: "User registered successfully",
        data: user,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Registration error:", error);

    const message =
      error instanceof Error ? error.message : "Something went wrong";

    const status = message === "Email already registered" ? 409 : 500;

    return NextResponse.json(
      {
        success: false,
        message,
      },
      { status }
    );
  }
}
    
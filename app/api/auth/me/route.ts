import { NextResponse } from "next/server";
import { connectMongoDB } from "@/lib/mongodb";
import { getCurrentUserPayload } from "@/lib/auth";
import User from "@/models/user";
import { success } from "zod";

export async function GET(){
    try{
        const payload = await getCurrentUserPayload();

        if(!payload){
            return NextResponse.json({
                success:false,
                message :" unauthorized",

            },
            {status :401}
        )
        }
        await connectMongoDB();

        const user = await User.findById(payload.sub)

        if(!user || !user.isActive){
            return NextResponse.json({
                success:false,
                message:"user not found"
            },{status:401})
        }

        return NextResponse.json({
            success: true,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
        })
    }catch (error) {
    console.error("Get current user error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 }
    );
  }
}
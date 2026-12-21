import { NextResponse } from "next/server";
import { requireRole } from "@/lib/authorization";

export async function GET() {
    const auth = await requireRole(["admin"])

    if(!auth.authorized){
        return NextResponse.json({
            success:false,
            message:auth.message,
        },
        {status:auth.status}
    )
    }

    return NextResponse.json({
        success:true,
        message:"welcome to admin dashboard",
        user:auth.user,
    })
}
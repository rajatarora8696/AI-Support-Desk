import { NextRequest,NextResponse } from "next/server";
import {loginSchema} from "@/validation/auth.validation"

import {loginUser} from "@/service/auth.service"

export async function POST (request : NextRequest){
    try{
        const body = await request.json();
        const validation = loginSchema.safeParse(body);

        if(!validation.success){
            return NextResponse.json({
                success:false,
                message : "validation failed",
                errors:validation.error.flatten(),
            
            },
        {status:400}
        )
        }

        const result = await loginUser(validation.data)

        const response = NextResponse.json({
            success:true,
            message:"login successful",
            user:result.user,
        }) 

        response.cookies.set("token",result.token,{
            httpOnly:true,
            secure:process.env.NODE_ENV === "production",
            sameSite :"lax",
            path:"/",
            maxAge: 60*60 *24
        })

      return  response 

    }catch(error){
        const message = error instanceof Error ? error.message : " something went wrong";

        const status = 
        message === " Invalid email and password " ? 401 : message === " Account is inactive" ? 403 : 500 ;

        return NextResponse.json({
            success:false,
            message},
            {status
        })
    }
} 
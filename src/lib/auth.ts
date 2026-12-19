import {cookies} from "next/headers"
import {verifyToken, type jwtPayload} from "@/lib/jwt"
export async function getCurrentUserPayload(): Promise<jwtPayload | null>{
    const cookieStore = await cookies()

    const token = cookieStore.get("token")?.value;

    if(!token){
        return null;
    }

    try{
        return verifyToken(token)
    }catch{
        return null
    }
}
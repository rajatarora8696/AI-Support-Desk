import jwt from "jsonwebtoken"

export interface jwtPayload {
    sub:string;
    role:"admin" | "agent" | "customer"
}

export function verifyToken(token:string):jwtPayload{
    const secret = process.env.JWT_SECRET;

    if(!secret){
        throw new Error ("JWT_SECRET is not conf.")

    }

    const decoded = jwt.verify(token,secret)

    if(
        typeof decoded ===  "string" || 
        typeof decoded.sub !== "string" || 

        !["admin","agent","customer"].includes(decoded.role as string )
    ){
        throw new Error("Invalid token payload")
    }

    return {
        sub:decoded.sub,
        role : decoded.role as jwtPayload["role"]
    }
}
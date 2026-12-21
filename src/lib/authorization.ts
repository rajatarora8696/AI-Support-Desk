import { getCurrentUserPayload } from "./auth";

type UserRole = "admin" | "agent" | "customer";

export  async function requireRole(allowedRoles:UserRole []){
    const user = await getCurrentUserPayload();

    if(!user){
        return {
            authrized : false as const ,
            status:401,
            message:"Unauthrized please login "
        }
    }

    if(!allowedRoles.includes(user.role)){
        return{
            authorized : false as const ,
              status: 403,
      message: "Forbidden. You don't have permission.",
        }
    }
     
    return {
        authorized:true as const  ,
        user
    }
}
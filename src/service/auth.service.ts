import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs";
import User from "@/models/user";
import { connectMongoDB } from "@/lib/mongodb";
import type { RegisterInput,LoginInput } from "@/validation/auth.validation";

export async function registerUser(data: RegisterInput) {
  // Connect to MongoDB
  await connectMongoDB();

  // Check whether the email already exists
  const existingUser = await User.findOne({
    email: data.email.toLowerCase(),
  });

  if (existingUser) {
    throw new Error("Email already registered");
  }

  // Hash the password before saving
  const hashedPassword = await bcrypt.hash(data.password, 12);

  // Create new user
  const user = await User.create({
    name: data.name,
    email: data.email.toLowerCase(),
    password: hashedPassword,
    role: "customer",
  });

  // Never return the password to the API caller
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
}


export async function loginUser(data: LoginInput) {
  await connectMongoDB();

  const user = await User.findOne({
    
    email: data.email.toLowerCase()
  }).select("+password")

  if (!user.isActive) {
    throw new Error("Account is inactive")
  }

  const isPasswordValid = await bcrypt.compare(
    data.password,
    user.password
  )
  if (!isPasswordValid) {
    throw new Error("Invalid email or password")
  }

  const secret = process.env.JWT_SECRET

   if (!secret){
      throw new Error ("JWT_SECRET is not configured")}


  const token = jwt.sign(

    {
      sub: user._id.toString(),
      role: user.role
    },
    secret,
    {
      expiresIn: "1d",
    }
  )

  return {
    token,
    user: {
      id: user._id.toString(),
      name: user.name,
    }
  }

}




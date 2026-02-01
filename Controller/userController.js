import { hashPassword,comparePassword } from "../utils/hash.js";
import { createToken} from "../utils/token.js";

import UserModel from "../Model/userModel.js";

export const signupUserController=async(req,res)=>{
    try {
        const {name, email, password, phone, address}=req.body;
        //const exUser=await UserModel.loginUserModel({email});
        //if(!exUser){
          //  return  res.status(400).json({error:error.message});
        //  }
        const newPassword=await hashPassword(password);
        const id=await UserModel.createUserModel({name, email, password:newPassword, phone, address});
        res.status(201).json({message:"User created successfully", userId:id});
    }catch (error) {
        res.status(500).json({error:error.message});
    }
}
export const loginUserController=async(req,res)=>{
    try {
        const {email, password}=req.body;
        const user = await UserModel.loginUserModel(email);
        if(!user){
            return res.status(400).json({message:"Invalid email or password"});
        }
        const isMatch=await comparePassword(password, user.password);
        if(!isMatch){
            return res.status(400).json({message:"Invalid email or password"});
        }
        const token=createToken({id:user.id, email:user.email});
        res.status(200).json({message:"Login successful", token});
    }catch (error) {
        res.status(500).json({error:error.message});
    }
}
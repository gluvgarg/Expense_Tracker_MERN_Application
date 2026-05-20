import userModel from "../models/user.model.js";
import crypto, { createHash } from "crypto";
import jwt from "jsonwebtoken";
import config from "../config/config.js";




export async function register(req,res){
  const {username , email , password} = req.body;

  //check isalreadyexit or not
  const isAlreadyRegistered = await userModel.findOne(
     {
      $or : [
        {username},
        {email}
      ]
     }
  )

  //handle duplicate
  if(isAlreadyRegistered){
     res.status(409).json({
      message : "User with same name/email is already exist!"
    })
  }

  //creating hashed password
  const hashpassword = crypto.createHash("sha256").update(password).digest("hex");

  //create new user
  const user = await userModel.create({
    username,
    email,
    password : hashpassword,
  })

  //creating token
  const token = jwt.sign(
    {
      id : user._id,
    },config.JWT_SECRET,
    {
      expiresIn : '1d'
    }
  )

  //sending the response
  res.status(200).json({
    message: "User successfully registered!!"
  ,user:{
    username : user.username,
    email : user.email, 
  },token})
}

export async function getMe(req,res){

  const user = await userModel.findById(req.user.id);

  if(!user){
    return res.status(404).json({
      message : "User not found"
    })
  }

  res.status(200).json({
    message : "User found successfully",
    user : {
      username : user.username,
      email : user.email,
    }
  })

}

export async function login(req,res){
  const {email , password} = req.body;

  const user = await userModel.findOne({email});

  //check user is already exists or not
  if(!user){
    res.status(404).json({
      message : "User not exist with this email."
    })
  }

  //generate the hashpassword of input
  const hashpassword = crypto.createHash("sha256").update(password).digest("hex");

  //compare the hashpassword with database user
  if(user.password !== hashpassword){
    return res.status(401).json({
      message : "Invalid Credentials"
    })
  }

  //create token
  const token = jwt.sign({
   id : user._id,
  }, config.JWT_SECRET,{
    expiresIn : '1d'
  });

  //send response
  res.status(200).json({
    message : "User is successfully login",
    token,
    user : {
      username : user.username,
      email : user.email,
    }
  });

}
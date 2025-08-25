const User=require('../models/User')
const bcrypt=require('bcryptjs')
const jwt=require('jsonwebtoken')

exports.register=async(req,res)=>{
    const {username,password,role}=req.body;
    const hashedPassword=await bcrypt.hash(password,10)
    try{
        const user=await User.create({username,password:hashedPassword,role:role||"user"})
        res.status(201).json({message:"username registered",role:user.role})
    }catch(err){
        res.status(400).json({error:"username already registered"})
    }
}

exports.adminLogin=(req,res)=>{
    const {username,password}=req.body;

    const ADMIN_USERNAME="admin";
    const ADMIN_PASSWORD="asw@123";

    if(username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD){
        return res.status(401).json({error:"invalid admin credentials"})
    }

    const token=jwt.sign({role:"admin",username:ADMIN_USERNAME},
        process.env.JWT_SECRET,{expiresIn:'1hr'}
    )

    res.json({token,role:"admin",message:"admin logged successfully"})
}

exports.login=async(req,res)=>{
    const {username,password}=req.body;
    const user=await User.findOne({username})
    if(!user) return res.status(401).json({error:"invalid"})
        const isMatch=await bcrypt.compare(password,user.password)
    if(!isMatch) return res.status(401).json({error:"invalid credentials"})
        
    const token=jwt.sign({userId:user._id,role:user.role},
        process.env.JWT_SECRET,{expiresIn:'1hr'}
    )
    res.json({token,role:user.role})
}
const User=require('../Models/authModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

//register callback
const registerController=async (req,res)=>
    
{
    try{
        const { name, email, password }= req.body;
        const user=await User.findOne({ email })
if (user) {
      return res.status(400).json({ message: "Email already registered" });
    }

const hashedPassword=await bcrypt.hash(password,10);
const newUser=new User(req.body)
newUser.password=hashedPassword
await newUser.save()
res.status(201).json({
    success:true,
    newUser,
})
    }catch(error){
        res.status(400).json({
            success:false,
            error,
        })

    }
}

//login callback
const loginController=async (req,res)=>
{
    try{
const {email,password}= req.body;
const user=await User.findOne({ email })

if(!user){
    res.status(404).json({message:"User not found"});
}
const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch)return res.status(401).json({message:'Invalid Credentialz'});
    const token=jwt.sign({userId:user._id},
        process.env.JWT_SECRET,{expiresIn:'1h'});
res.status(200).json({
    message:"Login successful",
    success:true,
    user,
    token, // Include the JWT token in the response
})

    }catch(error){
       res.status(400).json({
        success:false,
        error,});
    }
};

module.exports={registerController,loginController}
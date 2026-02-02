const jwt = require("jsonwebtoken");
const User = require('../models/user.model');

exports.authenticate = async(req,res,next)=>{
    const header = req.headers.authorization;
    if(!header?.startsWith('Bearer ')){
        return res.json('Wrong Token');
    }
    const token = header.split(' ')[1];
    try{
    const decode = await jwt.verify(token,process.env.JWT_SECRET);
    const user = await User.findById(decode.id);
    req.user=user;
    next();
    }
    catch(err){
        res.json({Message:err.message});
    }
}
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const User = require('../models/user.model');

exports.logIn = async(req,res)=>{
    const {email,password} = req.body;
    const user = await User.findOne({email:email});
    if(!user){
        return res.json('Wrong Email');
    }
    const match = await bcrypt.compare(password,user.password);
    if(!match){
        return res.json('Wrong pass');
    }
    const token = jwt.sign(
        {id:user._id,role:user.role,name:user.name},
        process.env.JWT_SECRET,
        {expiresIn:process.env.JWT_EXPIRES_IN}
    )
    res.json(token);
}
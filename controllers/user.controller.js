const User = require('../models/user.model');
const bcrypt = require("bcrypt");

exports.addUser =async(req,res,next)=>{
    try{
    const {firstName,lastName,age,email,pass,phone,buldingNumber,floor,apartment
        ,streatName,specialMark,} = req.body;
    const address = {buldingNumber,floor,apartment,streatName,specialMark};
    const password = await bcrypt.hash(pass,10); 
    const user = await User.create({firstName,lastName,age,email,password,phone});
    user.addresses.push(address);
    if(user.addresses.length === 1){
        user.addresses[0].isActive = true;
    }
    await user.save();
    res.json(user);
    }
    catch(err){
        res.json(err.message);
    }
}

exports.addAddress =(role) => async(req,res,next)=>{
    const {buldingNumber,floor,apartment,streatName,specialMark} = req.body;
    const userId = req.user.id;
    const user = await User.findById(userId);
    if(!user){
        const err = new Error(`There is no user with Id:${id}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    const address = {buldingNumber,floor,apartment,streatName,specialMark};
    user.addresses.push(address);
    if(user.addresses.length === 1){
        user.addresses[0].isActive = true;
    }
    await user.save();
    res.json(user);
}

exports.activeAddress =(role) => async(req,res,next)=>{
    const {addId} = req.body;
    const userId = req.user.id
    const user = await User.findById(userId);
    if(!user){
        const err = new Error('User not found');
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    user.addresses.forEach(add=>{
        add.isActive=false;
        if(addId === add._id.toString()){
            add.isActive = true;
        }
    })
    await user.save();
    res.json(user); 
}

exports.getAllUsers =(role) => async (req,res,next)=>{
    const users = await User.find({isDeleted:false});
    if(!users){
        const err = new Error('There is no users');
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    res.json(users);
}

exports.updateUser =(role) => async (req,res,next)=>{
    const {firstName,lastName,age,phone} = req.body;
    const id = req.user.id; 
    const user = await User.findOneAndUpdate({_id: id},{firstName,lastName,age,phone},{new:true});
    if(!user){
        const err = new Error(`There is no user with Id:${id}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    res.json(user);
    }


exports.deleteUser =(role) => async(req,res,next)=>{
    const id = req.params.id;
    const user = await User.findById(id);
    if(!user){
        const err = new Error(`There is no user with Id:${id}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    user.isDeleted = true;
    user.save();
    res.json(user);
}

exports.getUserById =(role)=> async(req,res,next)=>{
    const userId = req.user.id;
    const user = await User.findById(userId);
    if(!user){
        const err = new Error(`There is no user with Id:${userId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    res.json(user);
}
const Review = require('../models/review.model');
const User = require('../models/user.model');

exports.createReview =(role) => async(req,res)=>{
    try{
    const opinion = req.body;
    const user = req.user.id;
    const refUser = await User.findById(user);
    if(!refUser){
        const err = new Error(`There is no user has id ${user}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    const review = await Review.create({user,opinion});
    res.json(review);
    }
    catch(err){
        res.json({Messgae:err.message});
    }
}

exports.getAllReviews =(role)=> async(req,res)=>{
    try{
    const reviews = await Review.find().populate('user','firstName lastName');
    res.json(reviews);
    }
    catch(err){
        res.json({Message:err.message});
    }
}

exports.updateReview =(role) => async(req,res)=>{
    const{reviewId,opinion} = req.body;
    const newReview = await Review.findAndUpdate({reviewId},{opinion},{new:true});
    if(!newReview){
        const err = new Error(`There is no review has id ${reviewId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    res.json(newReview);
}

exports.approveReview =(role) => async(req,res)=>{
    const reviewId = req.params.id;
    const review = await Review.findById(reviewId);
    if(!review){
        const err = new Error(`There is no review has id ${reviewId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    review.isActive = true;
    review.save();
    res.json(review);
}

exports.getOneReview = async(req,res)=>{
    try{
    const{reviewId} = req.body;
    const review = await Review.findById(reviewId);
    if(!review){
        const err = new Error(`There is no review has id ${reviewId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    res.json(review);
    }
    catch(err){
        res.json({Message:err.message});
    }
}

exports.getApprovedReviews =async (req,res)=>{
    try
    {
    const reviews = await Review.find({isActive:true});
    res.json(reviews);
    }
    catch(err){
        res.json({Message:err.message});
    }
}

exports.hideReview =async (req,res)=>{
    try{
    const id = req.params.id;
    const review = await Review.findById(id);
    console.log(id);
    console.log('id');
    // if(!review){
    //     const err = new Error(`There is no review has id ${id}`);
    //     err.statusCode = 404;
    //     err.isOperational = true;
    //     return next(err);
    // }
    review.isActive = false;
    review.save();
    res.json(review);
}
catch(err){
    res.json(err.message)
}
}
const Category = require('../models/category.model');
const Product = require('../models/product.model');
exports.createCategory =(role) => async(req,res)=>{
    try{
    const {name,slug} = req.body;
    const category = await Category.create({name,slug});
    res.json(category);
    }
    catch(err){
        res.json(err);
    }
}

exports.getCategories = async(req,res)=>{
    try{
    const category = await Category.find({isDeleted:false});
    res.json(category);
    }
    catch(err){
        res.json({Message:err.message});
    }
}

exports.getCategory = async(req,res)=>{
    try{
        const {id} = req.body;
        const category = await Category.findById(id);
        res.json(category);
    }
    catch(err){
        res.json({Message:err.message});
    }
}

exports.deleteCategory =(role) => async(req,res)=>{
    try{
    const id = req.params.id;
    const category = await Category.findById(id);
    category.isDeleted = true;
    console.log('here');
    category.save();
    res.json(category);
    }
    catch(err)
    {
        res.json({Message:err.message});
    }
}

exports.updateCategory =(role) => async(req,res)=>{
    try{
    const {name,slug} = req.body;
    const category = await Category.findByIdAndUpdate(id,{name,slug,isDeleted});
    res.json(category);
    }
    catch(err){
        res.json({Message:err.message});
    }
}

exports.getProductsByCategory =(role)=>async (req,res,next)=>{
    try{
    const categoryId = req.params.id;
    const product = await Product.find({category:categoryId});
    res.json(product);
    }
    catch(err){
        next(err);
    }
}
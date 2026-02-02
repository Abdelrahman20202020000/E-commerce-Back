const SubCategory = require('../models/subcategory.model');
const Category = require('../models/category.model');
const Product = require('../models/product.model');
exports.createSubCategory =(role) => async(req,res)=>{
    const {name,slug,category} = req.body;
    const refCategory = await Category.findOne({name:category});
    if(!refCategory){
        const err = new Error(`There is no category has name ${refCategory}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    const subCategory = await SubCategory.create({name,slug,category:refCategory._id});
    res.json(subCategory);
}

exports.getSubCategories = async(req,res)=>{
    try{
    const subcategory = await SubCategory.find({isDeleted:false}).populate('category','name category');
    res.json(subcategory);
    }
    catch(err){
        res.json({Message:err.message});
    }
}

exports.getOneSubCategory = async(req,res)=>{
    try{
    const {id} = req.body;
    const subCategory = await SubCategory.findById(id).populate('category','name category');
    res.json(subCategory); 
    }
    catch(err){
        res.json({Message:err.message});
    }
}

exports.deleteSubCategory =(role) => async(req,res)=>{
    const id = req.params.id;
    console.log(id);
    const subCategory = await SubCategory.findById(id);
    if(!subCategory){
        const err = new Error(`There is no subCategory has id ${id}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    subCategory.isDeleted = true;
    subCategory.save();
    res.json(subCategory);    
}

exports.updateSubCategory =(role) => async(req,res)=>{
    try{
    const {id,name,slug,category,isDeleted} = req.body;
    const subCategory = await SubCategory.findByIdAndUpdate(id,{name,slug,category,isDeleted});
    res.json(subCategory);
    }
    catch(err){
        res.json({Message:err.message});
    }
}

exports.getProductsBySubCategory =(role)=>async (req,res,next)=>{
    try{
    const subCategoryId = req.params.id;
    const product = await Product.find({subCategory:subCategoryId});
    res.json(product);
    }
    catch(err){
        next(err);
    }
}
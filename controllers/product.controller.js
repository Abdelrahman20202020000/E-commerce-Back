const Product = require('../models/product.model');
const Category = require('../models/category.model');
const SubCategory = require('../models/subcategory.model');
const logger = require('../utilities/logger.utili');
const catchAsync = require('../utilities/catch-async.utiliti');

exports.getAllProducts =catchAsync(async(req,res,next)=>{
    const product = await Product.find({isDeleted:false}).populate('category','name').populate('subCategory','name');
    logger.info('get all products')
    if(!product){
        const err = new Error('There is no products');
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    res.json(product);
}) 

exports.addProduct =(role) => async(req,res,next)=>{
    const {name,price,description,stock,slug,category,subCategory} = req.body;
    const refCategory = await Category.findOne({name:category});
    const refSubCategory = await SubCategory.findOne({name:subCategory});
    if(!refCategory){
        const err = new Error(`There is no category has name ${category}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    if(!refSubCategory){
        const err = new Error(`There is no subcategory has name ${subCategory}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    const product = await Product.create({name,price,imgUrl: req.file.filename,description,stock,slug,
        category:refCategory._id
        ,subCategory:refSubCategory._id});   
    res.json(product);
    }


exports.getProductById = async (req,res,next)=>{
    const id = req.params.id;
    const product = await Product.findById(id).populate('category','name').populate('subCategory','name');
    if(!product){
        const err = new Error(`There is no product with Id:${id}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    res.json(product);
}

exports.updateProduct = (role)=> async (req,res,next)=>{
    const id = req.params.id;
    const {name,price,imgUrl,description,stock,slug} = req.body;
    const product = await Product.findByIdAndUpdate(id,{name,price,imgUrl,description,stock,slug},{new:true});
    if(!product){
        const err = new Error(`There is no product with Id:${id}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    res.json(product);
}

exports.deleteProduct =(role) => async(req,res,next)=>{
    const id = req.params.id;
    const product = await Product.findById(id);
    if(!product){
        const err = new Error(`There is no product with Id:${id}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    product.isDeleted = true;
    product.save();
    res.json(product);
}

exports.getBestSellers =async(req,res,next)=>{
    const products =await Product.find().populate('category','name').populate('subCategory','name')
    .sort({salesCount:-1}).limit(5);
    if(!products){
        const err = new Error('Sorry There is no products here');
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    res.json(products);
}

exports.getNewArrives =async(req,res)=>{
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate()-5);
    const products = await Product.find({arrives:{$gte:thirtyDaysAgo}})
    .populate('category','name').populate('subCategory','name');
    if(!products){
        const err = new Error('Sorry There is no products here');
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    res.json(products);
    }

exports.changePrice=(role)=>async(req,res)=>{
    const productId = req.params.id;
    const {price} = req.body;
    const product = await Product.findById(productId);
    product.price = price;
    product.save();
    res.json(product);
}
const Cart = require('../models/cart.mode');
const User = require('../models/user.model');
const Product = require('../models/product.model');


exports.AddToCart =(role)=> async(req,res,next)=>{
    try{
        
        const {productId} = req.body;
        const userId = req.user.id;
        const product = await Product.findById(productId);
        if(!product){
            const err = new Error(`There is no product with Id:${id}`);
            err.statusCode = 404;
            err.isOperational = true;
            return next(err);
        }
        
        let cart = await Cart.findOne({user:userId});
        
        if(!cart){
            cart = await Cart.create({user:userId,products:[]});
        }
        const exist = cart.products.find(p=>p.product.toString() === productId)
        if(exist){
            exist.quantity += 1;
            cart.totalQuantity +=1;
            calculatePriceAdd(cart);
            await cart.save();
            return res.json(cart);
        }
        const currentPrice = product.price;
        cart.products.push({
            product: product.id,
            price: currentPrice,
            quantity:1
        })
            calculatePriceAdd(cart);
            cart.totalQuantity +=1;
            await cart.save();
    } catch (err) {
        next(err);
    }
}

calculatePriceAdd = (cart)=>{
    let totalPrice=0

    cart.products.forEach(item=>{
        let value = item.price*item.quantity;
        totalPrice += value;
    })
    cart.totalPrice = totalPrice;
}

calculatePriceDelete = (cart,product)=>{
     cart.totalPrice - product.price;
}

exports.getCarts =(role)=> async(req,res,next)=>{
    console.log('here')
    const carts = await Cart.find();
    if(!carts){
        const err = new Error('There is no carts}');
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }

    res.json(carts);
}

exports.getOneCart =(role)=> async (req,res,next)=>{
    userId = req.user.id;
    const cart = await Cart.findOne({user:userId}).populate('products.product','name price imgUrl');
    if(!cart){
        const err = new Error(`There is no cart with Id:${userId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    res.json(cart);
}

exports.getCartByUserId =(role)=> async(req,res,next)=>{
    userId = req.user.id;
    const cart = await Cart.findOne({ user: userId }).populate('products.product','_id name price imgUrl isChanged');
    if(!cart){
        const err = new Error(`There is no cart for user with Id:${userId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    cart.products.forEach(p=>{
    if(p.price != p.product.price){
        p.isChanged = true;
    }
    });
    await cart.save();
    return res.json(cart);
}

exports.changedPriceProducts = (role)=> async(req,res,next)=>{
    try{
    userId = req.user.id;
    const cart = await Cart.findOne({ user: userId}).populate('products.product','name imgUrl price isChanged');
    if(!cart){
        const err = new Error(`There is no cart for user with Id:${userId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    const cartProducts = cart.products.filter(p=>p.isChanged==true);
    cart.products = cartProducts;
    return res.json(cart);
    }
    catch(err){
        res.json(err.message);
    }
}

exports.approveChanges =(role) => async(req,res,next)=>{
    const {productId} = req.body;
    userId = req.user.id;
    const cart =await Cart.findOne({user:userId}).populate('products.product','price');
    if(!cart){
        const err = new Error(`There is no cart for user with Id:${userId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    cart.products.forEach(p=>{
        if(p.product._id.toString() === productId){
            if(p.isChanged == true){
                let totalPrice = 0;
                p.isChanged = false;
                totalPrice= cart.totalPrice - p.price * p.quantity;
                p.price = p.product.price;
                let temp = p.quantity * p.price;
                totalPrice += temp;
                cart.totalPrice = totalPrice;
            }
        }
    })
    await cart.save();
    res.json(cart);
}

exports.refuseChanges =(role) => async(req,res,next)=>{
    const productId = req.params.id;
    userId = req.user.id;
    let totalPrice = 0;
    const cart =await Cart.findOne({user:userId});
    if(!cart){
        const err = new Error(`There is no cart for user with Id:${userId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    const product = cart.products.find(p=>p.product.toString() === productId);
    cart.products = cart.products.filter(p=>p.product.toString() != productId || p.isChanged == false);
    for(const p of cart.products){
        totalPrice += p.price*p.quantity;
    }
    cart.totalPrice = totalPrice;
    cart.totalQuantity = cart.totalQuantity-product.quantity;
    await cart.save();
    res.json(cart);
};

exports.deleteProductFromCart =(role) => async(req,res,next)=>{
    const {productId} = req.params;
    const userId = req.user.id;
    const product = await Product.findById(productId);
    const cart = await Cart.findOne({user:userId});
    if(!cart){
        const err = new Error(`There is no cart for user with Id:${userId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    if(!product){
        const err = new Error(`There is no product with Id:${productId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    if(cart.products.length==0){
        const err = new Error(`The cart is empty`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    const item = cart.products.find(
        p => p.product.toString() === productId
      );
      if(!item){
        const err = new Error('Sorry we can not find this product in the cart');
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
      item.quantity -= 1;
      if(item.quantity==0){
        cart.products=cart.products.filter(p=>p.id!=item._id);
      }
      cart.totalPrice= cart.totalPrice - item.price;
      cart.totalQuantity-=1;
      console.log(cart.totalPrice);
      console.log(product.price);
      await cart.save();
      res.json('Deleted');
}

exports.deleteFullCart =(role) => async (req,res,next)=>{
    const userId = req.user.id;
    const cart = await Cart.findOne({user:userId});
    if(!cart){
        const err = new Error(`There is no cart for user with Id:${userId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    if(cart.products.length === 0){
        return res.json('Cart is already empty');
    }
    cart.products = []; 
    cart.productPriceUpdated=[];
    cart.totalQuantity=0;
    cart.totalPrice = 0;
    await cart.save();
    res.json('Deleted')
}
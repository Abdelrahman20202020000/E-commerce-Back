const Purchase = require('../models/purchase.model');
const Product = require('../models/product.model')
const Cart = require('../models/cart.mode');
const User = require('../models/user.model');

exports.getAllPurchase =(role) =>async (req,res,next)=>{
    const purchase = await Purchase.find().populate('user','user firstName lastName email address phone')
    .populate('products.product','name price imgUrl slug');
    if(!purchase){
        const err = new Error('Sorry There is no purchase here'); 
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    res.json(purchase)
}

exports.getPurchaseRequesrt=(role)=>async(req,res,next)=>{
    try{
    const purchase = await Purchase.find({isCancelledByAdmin:false,isCancelledByUser:false,refundRequest:false});
    res.json(purchase)
    }
    catch(err){
        res.json(err.message);
    }
}

exports.acceptPurchase= (role)=> async(req,res,next)=>{
    try{
        const purchaseId = req.params.id;
        const purchase = await Purchase.findById(purchaseId);
        purchase.status = 'approved';
        await purchase.save();
    }
    catch(err){
        res.json(err.message);
    }
}

exports.refusePurchase=(role)=> async(req,res,next)=>{
    try{
        const purchaseId = req.params.id;
        const purchase = await Purchase.findById(purchaseId);
        if(purchase.status==='approved'){
            return res.json('This Purchase had been approved we can not refuse it');
        }
        purchase.status = 'refused';
        purchase.isCancelledByAdmin=true;
        await purchase.save();
    }
    catch(err){
        res.json(err.message);
    }
}

exports.getApprovedPurchase = (role)=>async(req,res,next)=>{
    try{
        const purchase = await Purchase.find({status:'approved'});
        res.json(purchase);
        }
        catch(err){
            res.json(err.message);
        }
}

exports.createPurchase =(role) => async (req,res,next)=>{
    const userId = req.user.id;
    const cart = await Cart.findOne({user:userId});
    const user = await User.findById(userId);
    if(!cart){
        const err = new Error(`There is no cart for user with Id:${userId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    if(cart.products.length==0){
        const err = new Error(`There is no products to make an order`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    if(cart.isCheckedOut == true){
        return res.json('Already purchase');
    }
    cart.products.map(p=>{
        if(p.isChanged == true){
            return res.json("Sorry There is products their price had been changed");
        }
    })
    const address = user.addresses.find(p=>p.isActive==true);
    if(!address){
        const err = new Error(`There is no address for this user`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    const purchase = await Purchase.create
    ({user:cart.user,products:cart.products,price:cart.totalPrice,quantity:cart.totalQuantity
        ,userName:user.firstName +' '+ user.lastName,userAddress:address,userPhone:user.phone});
    cart.isCheckedOut = true;
    cart.totalPrice=0;
    cart.totalQuantity=0;
    cart.products=[]
    await cart.save();
    res.json(purchase);
}

exports.cancelPurchaseByUser =(role) => async (req,res,next)=>{
    const purchaseId = req.params.id;
    const userId = req.user.id
    const cart = await Cart.findOne({user:userId});
    const purchase = await Purchase.findById(purchaseId);
    if(!purchase){
        const err = new Error(`There is no cart for Id:${purchaseId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    if(!purchase.status === 'pending'){
        return res.json('Sorry  You can not cancel this purchase');
    }
    purchase.isCancelledByUser = true;
    purchase.isCancelledByAdmin = true;
    purchase.status = 'canceled';
    await purchase.save();

}

exports.approveCancelRequest =(role) => async(req,res,next)=>{
    const{purchaseId} = req.body;
    const cart = await Cart.findOne({user:userId});
    const purchase = await Purchase.findById(purchaseId);
    if(!purchase){
        const err = new Error(`There is no cart for Id:${purchaseId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    if(isCancelledByUser!=true){
        const err = new Error(`user did not ask to cancel this:${purchaseId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    purchase.isCancelledByAdmin = true;
    await purchase.save();
}

exports.rejectCancelRequest =(role) => async(req,res,next)=>{
    const{purchaseId} = req.body;
    const cart = await Cart.findOne({user:userId});
    const purchase = await Purchase.findById(purchaseId);
    if(!purchase){
        const err = new Error(`There is no cart for Id:${purchaseId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    if(isCancelledByUser!=true){
        const err = new Error(`user did not ask to cancel this:${purchaseId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    purchase.isCancelledByAdmin = false;
    await purchase.save();
    res.json('cancell user request');
}

exports.getMyPurchaseHistory = (role)=> async (req,res,next)=>{
    try{
    const userId = req.user.id
    const purchase = await Purchase.find({user:userId});
    res.json(purchase);
    }
    catch(err){
        res.json(err);
    }
}

exports.myCanceledPurchase = (role)=>async(req,res,next)=>{
    try{
    const id = req.user.id;
    const purchases = await Purchase.find({isCancelledByUser:true});
    res.json(purchases);
    }
    catch(err){
        res.json(err);
    }
}

exports.changePurchseStatus =(role) => async (req,res,next)=>{
    const purchaseId = req.params.id;
    const {status} = req.body;
    const purchase = await Purchase.findById(purchaseId);
    if(!purchase){
        const err = new Error(`There is no purchase for Id:${purchaseId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    const allowedStatus = ['pending', 'accepted','ready','shipped','refused','recieved'];
    if(!allowedStatus.includes(status)){
        const err = new Error(`There is no status named is ${status}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    if(allowedStatus==='recieved'){
        purchase.recievedAt = new Date();
    }
    purchase.status = status;
    await purchase.save();
    res.json(purchase);

}


exports.updatePurchase = (role) => async (req,res,next)=>{
    const {id,products,price,quantity} = req.body;
    const purchase = await Purchase.findAndUpdate({id},{products,price,quantity},{new:true});
    if(!purchase){
        const err = new Error(`There is no purchase for Id:${id}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    res.json(purchase)
    }
    
exports.getOnePurchase = async(req,res,next)=>{
        const {id} = req.body;
        const purchase = await Purchase.findById(id).populate('user','firstName lastName email address phone')
        .populate('products.product','phone price imgUrl slug');
        if(!purchase){
            const err = new Error(`There is no purchase for Id:${id}`);
            err.statusCode = 404;
            err.isOperational = true;
            return next(err);
        }
        res.json(purchase)
}

exports.getMyPurchases=(role)=>async(req,res,next)=>{
    try{
    const allowedStatus = ['pending', 'approved', 'shipped'];
    const userId = req.user.id;
    const purchases = await Purchase.find({user:userId,
        isCancelledByUser:false,
        isCancelledByAdmin:false,
        status:{$ne:'rejected refund'}});
    res.json(purchases);
    }
    catch(err){
        res.json(err);
    }
}

exports.refundRequest =(role) => async(req,res,next)=>{
    const userId = req.user.id;
    const {purchaseId} = req.body;
    const purchase = await Purchase.findById(purchaseId);
    const user = await User.findById(userId);
    const now = new Date();
    const receivedAt = new Date(purchase.recievedAt);
    const diffInDays = (now - receivedAt) / (1000 * 60 * 60 * 24);

    if(!user){
        const err = new Error(`There is no user with Id:${userId}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    if(!purchase){
        const err = new Error(`There is no purchase with Id:${id}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    
    if(!purchase.status==='recieved'){
        const err = new Error('The order had not been recieved yet');
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    if(diffInDays < 14){
        const err = new Error('Sorry 14 days had been left');
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    if(purchase.isCancelled==true){
        const err = new Error('The purchase is already canceled');
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    if(purchase.refundRequest==true){
        
        const err = new Error('The purchase is already refunded');
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    purchase.refundRequest=true;
    purchase.save();
    res.json(purchase);
}

exports.getMyRefundRequest = (role)=>async(req,res,next)=>{
    try{
       const userId = req.user.id;
       const refunds = await Purchase.find({user:userId,refundRequest:true});
       res.json(refunds); 
    }
    catch(err){
        res.json(err.message);
    }
}

exports.approveRefund =(role) => async(req,res,next)=>{
    const purchaseId = req.params.id;
    const purchase = await Purchase.findById(purchaseId);
    if(!purchase){
        const err = new Error(`There is no purchase with Id:${id}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    if(purchase.refundRequest==false){
        const err = new Error('The purchase does not have refund request');
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    if(purchase.isCancelledByAdmin==true){
        const err = new Error('The purchase is already canceled');
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    purchase.isCancelledByAdmin=true;
    purchase.status='refunded';
    purchase.save();
    res.json(purchase);
}

exports.rejectRefund =(role) => async(req,res,next)=>{
    const purchaseId = req.params.id;
    const purchase = await Purchase.findById(purchaseId);
    if(!purchase){
        const err = new Error(`There is no purchase with Id:${id}`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    if(purchase.refundRequest==false){
        const err = new Error('The purchase does not have refund request');
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    if(purchase.isCancelled==true){
        const err = new Error('The purchase is already canceled');
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    purchase.isCancelled=false;
    purchase.status='rejected refund'
    purchase.save();
    res.json(purchase);
}

exports.getRefundRequests =(role) => async(req,res,next)=>{
    const purchase = await Purchase.find({refundRequest:true})
    .populate('products.product','name');
    if(!purchase){
        const err = new Error(`There is no purchase request`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    res.json(purchase);
}

exports.getCancelledPurchase =(role) => async(req,res)=>{
    const purchase = await Purchase.find({isCancelledByAdmin:true});
    if(!purchase){
        const err = new Error(`There is no purchase request`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    res.json(purchase);
}

exports.getRejectedRefund =(role) => async(req,res)=>{
    const purchase = await Purchase.find({isCancelledByAdmin:false , isCancelledByUser:true});
    if(!purchase){
        const err = new Error(`There is no purchase request`);
        err.statusCode = 404;
        err.isOperational = true;
        return next(err);
    }
    res.json(purchase);
}
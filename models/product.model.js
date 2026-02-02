const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    imgUrl:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    stock:{
        type:Number,
        required:true
    },
    slug:{
        type : String,
        required:true,
        unique:true 
    },
    salesCount:{
        type:Number,
        default:0
    },
    isDeleted:{
        type:Boolean,
        default:false
    },
    arrives:{
        type:Date,
        default:Date.now
    },
    category:{
        type:mongoose.Types.ObjectId,
        ref:'Category',
        required:true
    },
    subCategory:{
        type:mongoose.Types.ObjectId,
        ref:'SubCategory',
        required:true
    }
},{
    timestamps:true
})

module.exports = mongoose.model('Product',productSchema);
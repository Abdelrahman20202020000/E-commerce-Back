const mongoose = require('mongoose');

const cartSchema = mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
        unique:true
    },
    products:[
        {
            product:
            {
                type:mongoose.Schema.Types.ObjectId,
                ref:'Product',
                required:true
            },
            quantity:{
                type:Number,
                default:0
            },
            price:{
                type:Number,
            },
            isChanged:{
                type:Boolean,
                default:false
            }
        }
    ],
    totalQuantity:{
        type:Number,
        default:0
    },
    totalPrice:{
        type:Number,
        default:0
    },
    },{timestamps: true})


module.exports = mongoose.model('Cart',cartSchema);
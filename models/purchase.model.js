const mongoose = require('mongoose');

const purchaseSchema = mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    userName:{
        type:String,
        required:true
    },
    // userAddress:{
    //     type:String,
    //     required:true
    // },
    userAddress:{
        buldingNumber: Number,
        floor: Number,
        apartment: String,
        streatName: String,
        specialMark: String,
        isActive: Boolean
    },
    userPhone:{
        type:String,
        required:true
    },
    products:[
        {
            product:{
                type:mongoose.Schema.Types.ObjectId,
                ref:'Product',
                required:true,
                price:{
                    type:Number,
                    required:true,
                    default:0
                }
            }
        }
    ],
    purshesAt:{
        type:Date,
        default:Date.now
    },
    recievedAt:{
        type:Date,
    },
    price:{
        type:Number,
        default:0,
        required:true
    },
    quantity:{
        type:Number,
        default:1,
        required:true
    },
    isCancelledByUser:{
        type:Boolean,
        default:false
    },
    isCancelledByAdmin:{
        type:Boolean,
        default:false
    },
    refundRequest:{
        type:Boolean,
        default:false
    },
    status: {
        type: String,
        enum: ['pending', 'approved','ready','shipped','recieved','refused','canceled','refunded','rejected refund'],
        default: 'pending'
    }
})


module.exports = mongoose.model('Purchase',purchaseSchema);
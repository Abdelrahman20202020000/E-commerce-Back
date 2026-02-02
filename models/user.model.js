const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        min:15
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
        min:5
    },
    addresses:[
        {
            buldingNumber:Number,
            floor:Number,
            apartment:String,
            streatName:String,
            specialMark:String,
            isActive:{
                type:Boolean,
                default:false
            }
        }
    ]
    ,
    // address:{
    //     type:String,
    //     required:true
    // },
    // secAddress:{
    //     type:String,
    // },
    // thirdAddress:{
    //     type:String,
    // },
    phone:{
        type:String,
        required:true,
        unique:true
    },
    role:{
        type:String,
        enum:['user','admin'],
        default:'user'
    },
    isDeleted:{
        type:Boolean,
        default:false
    }
},{timestamps:true})

module.exports = mongoose.model('User',userSchema);
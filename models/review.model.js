const mongoose = require('mongoose');

const reviewSchema = mongoose.Schema({
    user:{
        type:mongoose.Types.ObjectId,
        ref:'User',
        required:true
    },
    opinion:{
        type:String,
        required:true,
        min:10
    },
    isActive:{
        type:Boolean,
        default:false
    }
})

module.exports = mongoose.model('Review',reviewSchema);
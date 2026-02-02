const Purchase = require('../models/purchase.model');
const mongoose = require('mongoose');

exports.getSalesReport = async (req,res)=>{
const {startDate,endDate}= req.query;
const matchStage = {};

if(startDate || endDate){
    matchStage.purchasedAt = {};
    if(startDate) matchStage.purchasedAt.$gte = new Date(startDate);
    if(endDate) matchStage.purchasedAt.$lte = new Date(endDate);
}

const summary = await Purchase.aggregate([

    {$match : matchStage},
    {
        $lookup :{
            from:'users',
            localField: 'user',
            foreignField: '_id',
            as:'user'
        }
    },
    {$unwind : '$user'},
    {
        $lookup:{
            from:'products',
            localField:'product',
            foreignField:'_id',
            as:'product'
        }
    },
    {$unwind:'$product'},
    {
        $addFields:{
            totalPrice:{$multiply:['$price','$quantity']}
        }
    },
    {
        $facet:{
            overallStat:[
                {
                    $group:{
                        _id:null,
                        totalSalesAmount:{$sum:'$totalPrice'},
                        totalQuantitySold:{$sum:'$quantity'},
                        totalPurchases:{$sum:1}
                    }
                }],
               topProducts: [{
                    $group:{
                        _id:'$product._id',
                        name:{$first:'$product.name'},
                        revenue:{$sum:'$totalPrice'},
                        quantitySold:{$sum:'$quantity'},
                        imgURL : {$first: '$product.imgURL'}
                    }
                },
                {$sort:{revenue:-1}},
                {$limit:5}]
            ,
            salesByUser:[
                {
                    $group:{
                        _id:'$user._id',
                        name:{$first:'$user.name'},
                        totalSpent:{$sum: '$totalPrice'},
                        totalPurchases:{$sum:1},
                        totalQuantity:{$sum:'$quantity'}
                    }
                },
                {$sort:{totalSpent:-1}},
                {$limit:5}
            ],
            monthlySales:[
                {
                    $group:{
                        _id:{
                            year:{$year:'$purchasedAt'},
                            month:{$month:'$purchasedAt'}
                        },
                        totalRevenue:{$sum:'$totalPrice'},
                        totalQuantity:{$sum:'$quantity'}

                    }
                },
               { $sort:{'_id.year':1,'_id.month':1}}
            ]

        }
    }

])

res.status(200).json({message :`sales report from: ${startDate}, to: ${endDate}`,data: summary})

}
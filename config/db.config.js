const mongoose = require('mongoose');
const connectDb = async()=>{
    try{
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log('Database connected');

    }
    catch(err){
        console.log('Database connection error:',err.message);
        process.exit(1);
    }
}
module.exports= connectDb;

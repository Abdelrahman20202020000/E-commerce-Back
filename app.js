const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const cors = require('cors');
const connectDb=require('./config/db.config');
const path = require('path');
const errorHandler = require('./middlewares/error-handler.middleware')
const port = process.env.PORT;
connectDb();

app.use(cors());

// const { createBackUp } = require('./services/backup.service');
// createBackUp();

app.use('/api/v1/auth',require('./routes/auth.route'))
app.use('/api/v1/product',require('./routes/product.route'));
app.use('/api/v1/cart',require('./routes/cart.route'));
app.use('/api/v1/user',require('./routes/user.route'));
app.use('/api/v1/purchase',require('./routes/purchase.route'));
app.use('/api/v1/review',require('./routes/review.route'));
app.use('/api/v1/category',require('./routes/category.route'));
app.use('/api/v1/subcategory',require('./routes/subcategory.router'));
app.use('/api/v1/report',require('./routes/report.route'));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.get('/',(req,res)=>{
    res.json('hello')
})
app.use(errorHandler);
app.listen(port,()=>{
    console.log(`We are flying on ${port}`)
})

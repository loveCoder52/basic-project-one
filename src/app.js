import express from 'express'
import dotenv from 'dotenv'
import connectDB from './config/index.js'
import userRoutes from './routes/user.route.js'
import  productRouters from './routes/product.route.js'

dotenv.config({
    path: '.env'
})

connectDB()

const app = express();

app.use(express.json())

app.use('/api/user', userRoutes)
app.use('/api/product', productRouters);

app.use((req, res) => { // 404 error handling for undefined routes
    res.status(404).json({
        success: false,
        message: "Route not found"
    })
})

// global error handling middleware
app.use((err, req, res, next) => {
    console.log(err.stack);
    res.status(500).json({
        success: false,
        message: err.message || "Internal Server Error"
    })
    
})


export default app;
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        productname: {
            type: String,
            required: true,
            trim: true
        }, 
        price: {
            type: Number,
            required: true
        },
    }, {timestamps: true});

const Product = mongoose.model('Product', productSchema);

export default Product;
import Product from "../models/product.model.js";

// const createProduct = async (req, res, next) => {

//     try {
//         let { productname, price } = req.body;

//         productname = productname?.trim().toLowerCase();

//         if (!productname || typeof productname !== "string" || productname.trim() === "") {
//             return res.status(400).json({
//                 success: false,
//                 message: "Invalid product name. product name must not be empty string!"
//             })
//         }

//         if (
//             price === undefined ||
//             typeof price !== "number" ||
//             isNaN(price) ||
//             price <= 0
//         ) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Price must be a positive number",
//             });
//         }

//         const existing = await Product.findOne({ productname });

//         if (existing) {
//             return res.status(409).json({
//                 success: false,
//                 message: "Product already exists"
//             })
//         }

//         const product = await Product.create({ productname, price })

//         res.status(201).json({
//             success: true,
//             message: "product created successfully",
//             product
//         })

//     } catch (error) {
//         next(error)
//     }
// }
export const createProduct = async (req, res, next) => {
  try {
    let { productname, price } = req.body;

    // sanitize input
    productname = productname?.trim().toLowerCase();

    // product name validation
    if (
      !productname ||
      typeof productname !== "string" ||
      productname === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "Product name is required",
      });
    }

    // price validation
    if (
      price === undefined ||
      typeof price !== "number" ||
      isNaN(price) ||
      price <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Price must be a positive number",
      });
    }

    // duplicate product check
    const existingProduct = await Product.findOne({ productname });

    if (existingProduct) {
      return res.status(409).json({
        success: false,
        message: "Product already exists",
      });
    }

    // create product
    const product = await Product.create({
      productname,
      price,
    });

    // success response
    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const {productname: oldproductname } = req.params;
    const {productname: newproductname } = req.body;

    const existing = await Product.findOne({productname: newproductname })
    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Product name is already taken"
      })
    }

    const product = await Product.findOneAndUpdate(
      { productname: oldproductname },
      { productname: newproductname },
      { new: true, runValidators: true }
    )

    if(!product){
      return res.status(404).json({
        success: false,
        message: "product doesn't exists"
      })
    }

    res.status(201).json({
      success: true,
      message: "productname updated successfully",
      product
    })

  } catch (error) {
    next(error)
  }
}

export const deleteProduct = async (req, res, next) => {
  try {
    const {productname} = req.params;

    const productToDelete = await Product.findOne({productname})
    if(!productToDelete){
      return res.status(409).json({
        success: false,
        message: "Product not found"
      })
    }

    const product = await Product.findOneAndDelete({productname})
    if(!product){
      return res.status(409).json({
        success: false,
        message: "Product not found"
      })
    }

    res.status(201).json({
      success: true,
      message: "Product deleted successfully",
      product
    })

  } catch (error) {
    next(error)
  }
}

export const getAllProduct = async (req, res, next) => {
  try {
    const product = await Product.find();

    res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      count: product.length,
      product
    })
  } catch (error) {
    next(error)
  }
}
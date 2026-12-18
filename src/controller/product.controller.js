import productModel from "../models/product.model.js";

class ProductController {
  //create
  async createProduct(req, res) {
    try {
      const { name, category, brand, isPublic } = req.body;
      if (!name || !category || !brand || !isPublic) {
        return res.status(404).json({
          status: false,
          message: "all fields are required",
        });
      }

      const productData = await productModel({
        name,
        category,
        brand,
        isPublic,
        isDeleted: false,
      });

      const data = await productData.save();

      if (data) {
        return res.status(201).json({
          status: true,
          message: "product created",
          data: data,
        });
      }
    } catch (error) {
      return res.status(500).json({
        status: true,
        message: error.message,
      });
    }
  }
  //read

  async getProduct(req, res) {
    try {
      const getData = await productModel.find(
        { isPublic: true } &&
        { isDeleted: false },
      );

      if (getData) {
        return res.status(200).json({
          status: true,
          message: "",
          total: getData.length,
          data: getData,
        });
      }
    } catch (error) {
      return res.status(500).json({
        status: true,
        message: error.message,
      });
    }
  }

  async updateById(req, res) {
    try {
      const id = req.params.id;
      const { name, category, brand, isPublic } = req.body;

      const updateProduct = await productModel.findByIdAndUpdate(
        id,
        {
          name,
          category,
          brand,
          isPublic,
        },
        { new: true },
      );

      if (!updateProduct) {
        return res.status(404).json({
          status: false,
          message: "product update failed",
        });
      } else {
        return res.status(200).json({
          status: true,
          message: "product updated successfully",
          data: updateProduct,
        });
      }
    } catch (error) {
      return res.status(505).json({
        status: true,
        message: error.message,
      });
    }
  }

  async deleteProduct(req, res) {
    try {
      const id = req.params.id;
      const deletedProduct = await productModel.findByIdAndUpdate(
        id,
        { isDeleted: true },
        { new: true },
      );

      if(!deletedProduct){
        return res.status(404).json({
          status: false,
          message: "failed to delete product",
        });
      }else{
        return res.status(200).json({
          status: true,
          message: "product deleted",
        });
      }
    } catch (error) {
        return res.status(500).json({
          status: false,
          message: "product update failed",
        });
    }
  };

  async searchByName(req,res){
    
    try {
        const query = req.params.query;
        const searchResult = await productModel.findOne({
            $or: [
                { name: { $regex: query, } },
                { category: { $regex: query, } },
                { brand: { $regex: query, } }
            ]
    });

        if(!searchResult){
            return res.status(404).json({
          status: false,
          message: "no data found",
        });
        }else{
            return res.status(200).json({
          status: false,
          message: `product found`,
          data: searchResult,
        });
        }
    } catch (error) {
        return res.status(500).json({
          status: false,
          message: error.message,
        });
    }

  }
}

export default new ProductController();

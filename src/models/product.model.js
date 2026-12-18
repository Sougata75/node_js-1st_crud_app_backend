import mongoose from 'mongoose';


const productSchema = new mongoose.Schema({
    name:{
        type: String,
        require: true,
    },
    category: {
        type: String,
        require: true,
    },
    brand: {
        type: String,
        require: true,
    },
    isPublic:{
        type: Boolean,
        require: true,
    },
    isDeleted: {
        type:Boolean,
        require: true,
    }
},{
    timestamps: true,
});

const productModel = mongoose.model('product', productSchema);

export default productModel;
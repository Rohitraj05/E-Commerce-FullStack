import mongoose from "mongoose";

const cartSchema = mongoose.Schema({
    userId: {
        type: String
    },
    productId: {
        type: mongoose.Schema.ObjectId,
        ref: 'product'
    },
    quantity: {
        type: Number,
        default: 1
    }
})

const cartModel = mongoose.model('cart', cartSchema);

export default cartModel;
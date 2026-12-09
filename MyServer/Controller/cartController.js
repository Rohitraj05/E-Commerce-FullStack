import cartModel from "../Modules/cartModel.js";

const addToCart = async (req, res) => {
    try {
        const { productId } = req.body;
        const { id } = req.user;
        if (!productId) {
            return res.status(400).json({ message: "Something went wrong !", success: false })
        }
        const isData = await cartModel.findOne({ userId: id, productId });
        if (isData) {
            return res.status(200).json({ message: "Item already exists in cart !", success: false })
        }

        await cartModel.create({
            userId: id,
            productId: productId
        })

        return res.status(200).json({ message: "Item added to cart !", success: true })
    } catch (error) {
        return res.status(500).json({ message: "Server is down !", success: false })
    }
}

const getCartItems = async (req, res) => {
    try {
        const { id } = req.user;
        const data = await cartModel.find({ userId: id }).populate('productId');
        return res.status(200).json({ message: "Success", data, success: true });
    } catch (error) {
        return res.status(500).json({ message: "Server is down !", success: false })
    }
}

const removeCart = async (req, res) => {
    try {
        const { id } = req.user;
        const { productId } = req.body;
        console.log(productId)
        if (!productId) {
            return res.status(400).json({ message: "Something went wrong !", success: false })
        }
        const response = await cartModel.deleteOne({
            userId: id, productId
        })


        return res.status(200).json({
            message: 'item remove from Cart', success: true
        })
    } catch (error) {
        return res.status(500).json({ message: "Server is down !", success: false })
    }

}

const increaseCartItem = async (req, res) => {
    try {
        const { productId } = req.body;
        const { id } = req.user;

        const item = await cartModel.findOne({ userId: id, productId });
        await cartModel.updateOne({ userId: id, productId }, {
            $set: { quantity: item.quantity + 1 }
        })
        return res.status(200).json({ message: "", success: true })
    } catch (error) {
        return res.status(500).json({ message: "Server is down !", success: false })
    }
}

const decreaseCartItem = async (req, res) => {
    try {
        const { productId } = req.body;
        const { id } = req.user;

        const item = await cartModel.findOne({ userId: id, productId });
        await cartModel.updateOne({ userId: id, productId }, {
            $set: { quantity: item.quantity - 1 }
        })
        return res.status(200).json({ message: "", success: true })
    } catch (error) {
        return res.status(500).json({ message: "Server is down !", success: false })
    }
}
export { addToCart, getCartItems, removeCart, increaseCartItem, decreaseCartItem }
import productModel from "../Modules/ProductUpload.js";


const addProduct = async (req, res) => {
    try {
        console.log(req.body);
        const { Title, Description, Rating, Brand, Category, RegularPrice, DiscountPrice, Image } = req.body;
        if (!Title || !Description || !Rating || !Brand || !RegularPrice || !DiscountPrice || !Image) {
            return res.status(400).json({ message: "All fields are required !", success: false })
        }
        const response = await productModel.create({
            Title: Title,
            Description: Description,
            Rating: Rating,
            Category: Category,
            Brand: Brand,
            RegularPrice: RegularPrice,
            DiscountPrice: DiscountPrice,
            Image: Image
        })

        return res.status(201).json({ message: "Product added succussfully !", success: true, data: response })

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server is down ohhh!", success: false })
    }
}

const getProducts = async (req, res) => {
    try {
        const data = await productModel.find();
        return res.status(200).json({ data: data, success: true });
    } catch (error) {
        return res.status(500).json({ message: "Server is down !", success: false })
    }
}



const getproductbyid = async (req, res) => {
    try {
        const { id } = req.body;

        const data = await productModel.findById(id);
        return res.status(200).json({ data: data, success: true });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server is down !", success: false })

    }

}

const getproductbyCategory = async (req, res) => {
    try {
        const { categoryId } = req.body;
        console.log(categoryId)
        const data = await productModel.find({ Category: categoryId });
        console.log(data)
        return res.status(200).json({ data: data, success: true });

    } catch (error) {
        return res.status(500).json({ message: "Server is down !", success: false })
    }
}

const searchProduct = async (req, res) => {
    const { searchQuery } = req.body; // Get the search query from the request
    try {
        const products = await productModel.find({
            Title: { $regex: searchQuery, $options: 'i' } // Case-insensitive search
        });
        res.json({ products });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
export { addProduct, getProducts, getproductbyid, getproductbyCategory, searchProduct }
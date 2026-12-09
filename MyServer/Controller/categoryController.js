import categoryModel from "../Modules/Category.js";

const addCategory = async (req, res) => {
    try {
        const { name, image } = req.body;
        if (!name || !image) {
            return res.status(400).json({ message: "Both fields are required !", success: false });
        }


        const response = await categoryModel.create({
            image: image,
            name: name
        })

        return res.status(201).json({ message: "Category added successfully !", success: true, data: response });
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Server is down !", success: false })
    }
}

const getAllCategory = async (req, res) => {
    try {
        const data = await categoryModel.find();
        return res.status(200).json({
            message: "category fetched success !",
            success: true,
            data: data
        })
    } catch (error) {
        return res.status(500).json({ message: 'Server is down !', success: false });
    }
}

export { addCategory, getAllCategory }
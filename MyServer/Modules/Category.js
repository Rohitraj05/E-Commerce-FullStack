import mongoose from "mongoose";


const categorySchema = mongoose.Schema({
    image: {
        type: String,
        require: true
    }
    ,

    name: {
        type: String,
        require: true
    }
})


const categoryModel = mongoose.model('category', categorySchema)

export default categoryModel;
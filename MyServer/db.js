import mongoose from "mongoose";

const connectDb = async () => {
    try {
        const connection = await mongoose.connect(process.env.DB_URI);
        console.log("DataBase connected success !");
    } catch (error) {
        console.log("DB connection failed !", error);
    }
}

export default connectDb
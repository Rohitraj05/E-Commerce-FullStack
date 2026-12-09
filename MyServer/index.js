import express from "express";
import categoryRouter from "./routes/categoryRoutes.js";
import connectDb from "./db.js";
import dotenv from 'dotenv'
import cors from 'cors'
import ProductUploadRoute from "./routes/ProductUploadRoute.js";
import userRouter from "./routes/userRouting.js";
import cookieParser from 'cookie-parser'
import cartRouter from "./routes/cartRoutes.js";
import orderRouter from "./routes/orderRoute.js";
dotenv.config();
const app = express();
app.use(express.json());
app.use(cookieParser());



app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));

const PORT = process.env.PORT;
connectDb();


//server
app.use("/api/category", categoryRouter);
app.use("/api/product", ProductUploadRoute);
app.use("/api/user", userRouter)
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);


app.get("/", (req, res) => {
    res.send("Hello, World! Server is running.");
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
}); 

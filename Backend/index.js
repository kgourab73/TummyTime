import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import cookieParser from 'cookie-parser';
import router from './routes/auth.routes.js';
import cors from 'cors';
import userRouter from './routes/user.routers.js';
import shopRouter from './routes/shop.route.js';
import itemRouter from './routes/item.routes.js';
dotenv.config();

const app=express();


const port=process.env.PORT;
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",
    credentials:true
}))
app.use("/api/auth",router);
app.use("/api/user",userRouter)
app.use("/api/shop",shopRouter)
app.use("/api/item",itemRouter)


app.listen(port,()=>{
    connectDB();
    console.log(`Server is running on port ${port}`);
});

import express from "express";
import { connectdb } from "./config/db.js";
import cors from "cors"
import authrouter from "./routers/auth.route.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
import contactRouter from "./routers/contact.router.js"
import currentuserRouter from "./routers/currentuser.route.js";
import serviceRouter from "./routers/service.route.js"
import adminRouter from "./routers/admin.route.js"
const app = express();
app.use(express.json());

const corsOption = {
    origin: ["http://localhost:5173",
   "https://finalpracticemern-nx9x.vercel.app"],
    methods: ["GET", "POST", "DELETE", "PUT", "PATCH"],
    credentials: true
};
app.use(cors(corsOption));

app.use("/api/auth", authrouter);
app.use("/api/msg",contactRouter)
app.use("/api/authenticated",currentuserRouter)
app.use("/api/data",serviceRouter);
app.use("/api/admin",adminRouter)
app.use(errorMiddleware)
await connectdb()
const PORT=process.env.PORT;
app.listen(PORT,()=>{
console.log(`server is running at port:http://localhost:${PORT}`)

})
import express, { type Application, type Request, type Response } from "express"
import { userRoute } from "./modules/users/user.route.js";
import { profileRoute } from "./modules/profile/profile.route.js";
import { authRouter } from "./modules/auth/auth.route.js";
import fs from "fs"
import logger from "./middleware/logger.js";
import gobalErrorHandler from "./middleware/globalErrorHandler.js";
import cors from "cors"

const app: Application = express()

const  corsOptions = {
  origin: ['http://localhost:3000'],
  optionsSuccessStatus: 200 
}

app.use(cors(corsOptions))
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(logger)

app.get("/", (req: Request, res: Response) => {

    res.status(200).json({
        success: true,
        message: "This is root route",
        author: "Farhan Ishrak"
    })
})


app.use("/api/v1/users", userRoute);
app.use("/api/v1/profile", profileRoute);
app.use("/api/v1/auth", authRouter);

app.use(gobalErrorHandler)


export default app;
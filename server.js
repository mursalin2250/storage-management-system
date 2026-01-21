import express from "express";
import { PORT } from "./src/config/envConfig.js";
import appRoutes from "./app.js";
import connectDB from "./src/config/db.js";
import morgan from "morgan";

const app = express();

connectDB();
app.use(express.json());
app.use(morgan);

app.get("/", (req,res) => {
    res.status(200).json({message: "Welcome to the storage management app"});
});

app.use("/api", appRoutes);

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

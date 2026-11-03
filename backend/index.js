require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Routes = require("./routes/route.js");

const app = express();
const PORT = process.env.PORT || 5000;
const isProduction = process.env.NODE_ENV === "production";

app.use(express.json({ limit: "10mb" }));
app.use(cors({
    origin: isProduction
        ? process.env.FRONTEND_URL
        : (process.env.FRONTEND_URL || "http://localhost:3000")
}));

app.use("/", Routes);

async function startServer() {
    let mongoUrl;
    if (isProduction) {
        mongoUrl = process.env.MONGO_URL;
        if (!mongoUrl) throw new Error("MONGO_URL must be configured in production.");
        if (!process.env.FRONTEND_URL) throw new Error("FRONTEND_URL must be configured in production.");
    } else {
        await require("./local-db.js");
        mongoUrl = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/smsproject";
    }
    await mongoose.connect(mongoUrl);
    console.log("Connected to MongoDB");
    app.listen(PORT, "0.0.0.0", () => console.log("Server started at port no. " + PORT));
}
startServer().catch((err) => {
    console.error("Failed to start backend:", err.message);
    process.exit(1);
});

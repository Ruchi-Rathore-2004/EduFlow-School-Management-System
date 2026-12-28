require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Routes = require("./routes/route.js");
const { validateTokenConfig } = require('./middleware/auth.js');
const { rejectMongoOperators } = require('./middleware/security.js');
const { ensureDemoAccounts } = require('./services/demo-accounts.js');

const app = express();
const PORT = process.env.PORT || 5000;
const isProduction = process.env.NODE_ENV === "production";
const frontendOrigin = isProduction && process.env.FRONTEND_URL
    ? new URL(process.env.FRONTEND_URL).origin
    : (process.env.FRONTEND_URL || "http://localhost:3000");
app.set('trust proxy', isProduction ? 1 : false);

app.disable('x-powered-by');
app.use(express.json({ limit: "2mb" }));
app.use(cors({
    origin: frontendOrigin,
    credentials: true,
}));
app.use((_req, res, next) => {
    res.set('X-Content-Type-Options', 'nosniff');
    res.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.set('X-Frame-Options', 'DENY');
    next();
});
app.use(rejectMongoOperators);

app.get('/health', (_req, res) => {
    const ready = mongoose.connection.readyState === 1;
    return res.status(ready ? 200 : 503).json({ status: ready ? 'ok' : 'unavailable' });
});

app.use("/", Routes);

async function startServer() {
    validateTokenConfig();
    let mongoUrl;
    if (isProduction) {
        mongoUrl = process.env.MONGO_URL;
        if (!mongoUrl) throw new Error("MONGO_URL must be configured in production.");
        if (!process.env.FRONTEND_URL) throw new Error("FRONTEND_URL must be configured in production.");
        if (!process.env.FRONTEND_URL.startsWith('https://')) throw new Error('FRONTEND_URL must use HTTPS in production.');
    } else {
        await require("./local-db.js");
        mongoUrl = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/smsproject";
    }
    await mongoose.connect(mongoUrl);
    await ensureDemoAccounts();
    console.log("Connected to MongoDB");
    app.listen(PORT, "0.0.0.0", () => console.log("Server started at port no. " + PORT));
}
startServer().catch(() => {
    console.error('Failed to start backend due to configuration or connection error');
    process.exit(1);
});

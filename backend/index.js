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
const logStartup = (event, details = {}) => {
    console.log(JSON.stringify({ timestamp: new Date().toISOString(), event, ...details }));
};
const redactStartupText = (value) => {
    let text = String(value ?? '');
    text = text.replace(/mongodb(?:\+srv)?:\/\/[^\s"'<>]+/gi, '[redacted MongoDB connection string]');
    for (const [key, secret] of Object.entries(process.env)) {
        if (secret && /(PASSWORD|SECRET|TOKEN|MONGO_URL|API_KEY)/i.test(key)) {
            text = text.split(secret).join('[redacted]');
        }
    }
    return text;
};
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
    logStartup('startup.begin');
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
    const mongoStartedAt = Date.now();
    logStartup('mongodb.connect.begin');
    await mongoose.connect(mongoUrl);
    logStartup('mongodb.connect.complete', { durationMs: Date.now() - mongoStartedAt });

    const demoStartedAt = Date.now();
    logStartup('demo_accounts.provision.begin');
    await ensureDemoAccounts();
    logStartup('demo_accounts.provision.complete', { durationMs: Date.now() - demoStartedAt });

    app.listen(PORT, "0.0.0.0", () => {
        logStartup('server.listening', { port: PORT, host: '0.0.0.0' });
        logStartup('health_endpoint.available', { path: '/health' });
    });
}
startServer().catch((error) => {
    logStartup('startup.failed', {
        errorName: redactStartupText(error?.name || 'Error'),
        errorMessage: redactStartupText(error?.message || 'Unknown startup error'),
        errorCode: error?.code,
        errorCodeName: redactStartupText(error?.codeName),
        errorStack: redactStartupText(error?.stack || ''),
    });
    process.exit(1);
});

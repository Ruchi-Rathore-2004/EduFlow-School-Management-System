const requestWindows = new Map();

function rateLimit({ max, windowMs }) {
    return (req, res, next) => {
        const now = Date.now();
        const key = `${req.ip || req.socket.remoteAddress}:${req.path}`;
        let entry = requestWindows.get(key);
        if (!entry || entry.resetAt <= now) {
            entry = { count: 0, resetAt: now + windowMs };
            requestWindows.set(key, entry);
        }
        entry.count += 1;
        res.set('RateLimit-Limit', String(max));
        res.set('RateLimit-Remaining', String(Math.max(0, max - entry.count)));
        res.set('RateLimit-Reset', String(Math.ceil(entry.resetAt / 1000)));
        if (entry.count > max) {
            res.set('Retry-After', String(Math.ceil((entry.resetAt - now) / 1000)));
            return res.status(429).json({ message: 'Too many requests. Please try again later.' });
        }
        if (requestWindows.size > 10000) {
            for (const [entryKey, value] of requestWindows) if (value.resetAt <= now) requestWindows.delete(entryKey);
        }
        return next();
    };
}

function hasUnsafeMongoKey(value) {
    const pending = [{ value, depth: 0 }];
    let inspected = 0;
    while (pending.length) {
        const { value: current, depth } = pending.pop();
        if (!current || typeof current !== 'object') continue;
        if (depth > 40 || ++inspected > 50000) return true;
        for (const [key, child] of Object.entries(current)) {
            if (key.startsWith('$') || key.includes('.') || ['__proto__', 'prototype', 'constructor'].includes(key)) return true;
            if (child && typeof child === 'object') pending.push({ value: child, depth: depth + 1 });
        }
    }
    return false;
}

function rejectMongoOperators(req, res, next) {
    if (hasUnsafeMongoKey(req.body) || hasUnsafeMongoKey(req.query)) {
        return res.status(400).json({ message: 'Invalid request fields' });
    }
    return next();
}

function validateFields(rules) {
    return (req, res, next) => {
        for (const [field, rule] of Object.entries(rules)) {
            const value = req.body?.[field];
            if (rule === 'string' && (typeof value !== 'string' || !value.trim())) {
                return res.status(400).json({ message: `${field} is required` });
            }
            if (rule === 'password' && (typeof value !== 'string' || value.length < 8 || value.length > 200)) {
                return res.status(400).json({ message: 'Password must be between 8 and 200 characters' });
            }
            if (rule === 'email' && (typeof value !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()))) {
                return res.status(400).json({ message: 'A valid email address is required' });
            }
            if (rule === 'positiveInteger' && !((typeof value === 'number' || typeof value === 'string') && /^\d+$/.test(String(value)) && Number(value) > 0)) {
                return res.status(400).json({ message: `${field} must be a positive integer` });
            }
        }
        return next();
    };
}

module.exports = { rateLimit, rejectMongoOperators, validateFields };

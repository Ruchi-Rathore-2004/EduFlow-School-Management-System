const ALLOWED_METHODS = new Set(['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE']);
const FORWARDED_REQUEST_HEADERS = [
    'accept',
    'authorization',
    'content-type',
    'cookie',
    'x-csrf-token',
    'x-admin-bootstrap-key',
];
const FORWARDED_RESPONSE_HEADERS = [
    'cache-control',
    'content-type',
    'retry-after',
    'ratelimit-limit',
    'ratelimit-remaining',
    'ratelimit-reset',
    'x-content-type-options',
    'referrer-policy',
    'x-frame-options',
];

module.exports = async function apiProxy(req, res) {
    const backendOrigin = process.env.BACKEND_URL;
    if (!backendOrigin) return res.status(503).json({ message: 'API proxy is not configured' });
    let backend;
    try {
        backend = new URL(backendOrigin);
        if (backend.protocol !== 'https:' || backend.pathname !== '/' || backend.search || backend.hash) {
            return res.status(500).json({ message: 'API proxy configuration is invalid' });
        }
    } catch (_error) {
        return res.status(500).json({ message: 'API proxy configuration is invalid' });
    }
    if (!ALLOWED_METHODS.has(req.method)) return res.status(405).json({ message: 'Method not allowed' });

    const incoming = new URL(req.url, 'https://vercel.invalid');
    const forwardedPath = incoming.searchParams.get('__proxy_path');
    if (!forwardedPath || forwardedPath.startsWith('/') || forwardedPath.includes('\\') || forwardedPath.split('/').some((part) => part === '.' || part === '..')) {
        return res.status(400).json({ message: 'Invalid API path' });
    }
    const target = new URL(backend.origin);
    target.pathname = `/${forwardedPath}`;
    for (const [name, value] of incoming.searchParams) {
        if (name !== '__proxy_path') target.searchParams.append(name, value);
    }
    const headers = new Headers();
    for (const name of FORWARDED_REQUEST_HEADERS) {
        const value = req.headers[name];
        if (typeof value === 'string') headers.set(name, value);
    }

    let body;
    if (!['GET', 'HEAD'].includes(req.method)) {
        if (req.body === undefined) {
            const chunks = [];
            for await (const chunk of req) chunks.push(Buffer.from(chunk));
            body = Buffer.concat(chunks);
        } else if (Buffer.isBuffer(req.body) || typeof req.body === 'string') {
            body = req.body;
        } else {
            body = JSON.stringify(req.body);
            if (!headers.has('content-type')) headers.set('content-type', 'application/json');
        }
    }

    try {
        const upstream = await fetch(target, {
            method: req.method,
            headers,
            body,
            redirect: 'manual',
            signal: AbortSignal.timeout(270000),
        });
        res.status(upstream.status);
        for (const name of FORWARDED_RESPONSE_HEADERS) {
            const value = upstream.headers.get(name);
            if (value) res.setHeader(name, value);
        }
        if (!upstream.headers.get('cache-control')) res.setHeader('Cache-Control', 'no-store');
        const cookies = typeof upstream.headers.getSetCookie === 'function'
            ? upstream.headers.getSetCookie()
            : (upstream.headers.get('set-cookie') || '').split(/,(?=\s*[^;,=\s]+=[^;,]*)/).filter(Boolean);
        if (cookies.length) res.setHeader('Set-Cookie', cookies);
        const payload = Buffer.from(await upstream.arrayBuffer());
        return res.end(payload);
    } catch (_error) {
        return res.status(502).json({ message: 'Backend service is temporarily unavailable' });
    }
};

module.exports.config = { maxDuration: 300 };

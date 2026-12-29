function normalizeServerMessage(data) {
    if (typeof data === 'string') {
        const trimmed = data.trim();
        if (!trimmed) return '';
        try {
            const parsed = JSON.parse(trimmed);
            return normalizeServerMessage(parsed);
        } catch (_error) {
            if (/<\s*(?:!doctype\s+html|html|body)\b/i.test(trimmed)) return 'The server returned an unexpected HTML response.';
            return trimmed.slice(0, 240);
        }
    }
    if (!data || typeof data !== 'object') return '';
    if (typeof data.message === 'string' && data.message.trim()) return data.message.trim();
    if (typeof data.error === 'string' && data.error.trim()) return data.error.trim();
    if (Array.isArray(data.errors) && data.errors.length) {
        return data.errors.map((item) => typeof item === 'string' ? item : item?.message).filter(Boolean).join('; ');
    }
    return '';
}

export function apiResponseErrorMessage(data, status, fallback = 'The request could not be completed.') {
    const message = normalizeServerMessage(data);
    const statusText = Number.isFinite(status) ? ` (HTTP ${status})` : '';
    if (message) return `${message}${statusText}`;
    if (typeof data === 'string' && /<\s*(?:!doctype\s+html|html|body)\b/i.test(data)) {
        return `The API returned an unexpected HTML response${statusText}. Check the Vercel proxy and backend route.`;
    }
    return `${fallback}${statusText}`;
}

export function apiErrorMessage(error, fallback = 'The request could not be completed.') {
    if (error?.response) return apiResponseErrorMessage(error.response.data, error.response.status, fallback);
    if (error?.message && error.message !== 'Network Error') return error.message;
    return 'Could not reach the API backend. Check the Vercel proxy and backend availability.';
}

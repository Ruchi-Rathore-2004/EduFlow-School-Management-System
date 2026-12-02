let csrfToken = null;
let csrfRequest = null;

function apiBase() {
    return (process.env.REACT_APP_BASE_URL || '').replace(/\/+$/, '');
}

export function setCsrfToken(token) {
    csrfToken = typeof token === 'string' && token ? token : null;
}

export function clearCsrfToken() {
    csrfToken = null;
    csrfRequest = null;
}

export async function getCsrfToken() {
    if (csrfToken) return csrfToken;
    if (!csrfRequest) {
        csrfRequest = fetch(`${apiBase()}/CsrfToken`, { credentials: 'include' })
            .then(async (response) => {
                if (!response.ok) throw new Error('Could not initialize secure session');
                const data = await response.json();
                setCsrfToken(data.csrfToken);
                return csrfToken;
            })
            .finally(() => { csrfRequest = null; });
    }
    return csrfRequest;
}

export async function apiFetch(input, init = {}) {
    const method = (init.method || 'GET').toUpperCase();
    const headers = new Headers(init.headers || {});
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
        headers.set('X-CSRF-Token', await getCsrfToken());
    }
    const response = await fetch(input, { ...init, method, headers, credentials: 'include' });
    if (response.status === 401) {
        localStorage.removeItem('user');
        clearCsrfToken();
        window.location.assign('/');
    }
    return response;
}

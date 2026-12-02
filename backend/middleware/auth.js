const crypto = require('crypto');
const Admin = require('../models/adminSchema.js');
const Teacher = require('../models/teacherSchema.js');
const Student = require('../models/studentSchema.js');

const ROLE_MODELS = { Admin, Teacher, Student };
const ISSUER = 'eduflow-api';
const TOKEN_TTL_SECONDS = 60 * 60;
const AUTH_COOKIE = 'eduflow_token';
const CSRF_COOKIE = 'eduflow_csrf';

function getSecret() {
    const secret = process.env.JWT_SECRET;
    if (!secret || Buffer.byteLength(secret) < 32) {
        throw new Error('JWT_SECRET must be configured with at least 32 bytes.');
    }
    return secret;
}

function validateTokenConfig() {
    getSecret();
}

function issueToken(user, role) {
    const now = Math.floor(Date.now() / 1000);
    const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
    const payload = Buffer.from(JSON.stringify({
        iss: ISSUER,
        sub: String(user._id),
        role,
        iat: now,
        exp: now + TOKEN_TTL_SECONDS,
    })).toString('base64url');
    const input = `${header}.${payload}`;
    const signature = crypto.createHmac('sha256', getSecret()).update(input).digest('base64url');
    return `${input}.${signature}`;
}

function cookiesFromRequest(req) {
    const output = Object.create(null);
    for (const part of (req.headers.cookie || '').split(';')) {
        const index = part.indexOf('=');
        if (index < 0) continue;
        const key = part.slice(0, index).trim();
        try { output[key] = decodeURIComponent(part.slice(index + 1).trim()); }
        catch (_error) { /* Ignore malformed cookie values. */ }
    }
    return output;
}

function createCsrfToken(userId = 'anonymous') {
    const nonce = crypto.randomBytes(32).toString('base64url');
    const signature = crypto.createHmac('sha256', getSecret()).update(`${nonce}.${userId}`).digest('base64url');
    return `${nonce}.${signature}`;
}

function cookieOptions() {
    const production = process.env.NODE_ENV === 'production';
    return {
        path: '/',
        secure: production,
        sameSite: production ? 'none' : 'lax',
        maxAge: TOKEN_TTL_SECONDS * 1000,
    };
}

function setAuthCookies(res, token, userId) {
    const options = cookieOptions();
    const csrfToken = createCsrfToken(String(userId));
    res.cookie(AUTH_COOKIE, token, { ...options, httpOnly: true });
    res.cookie(CSRF_COOKIE, csrfToken, { ...options, httpOnly: false });
    return csrfToken;
}

function clearAuthCookies(res) {
    const { maxAge: _maxAge, ...options } = cookieOptions();
    res.clearCookie(AUTH_COOKIE, { ...options, httpOnly: true });
    res.clearCookie(CSRF_COOKIE, { ...options, httpOnly: false });
}

function getCsrfToken(req, res) {
    const cookies = cookiesFromRequest(req);
    const csrfToken = cookies[CSRF_COOKIE] || createCsrfToken();
    if (!cookies[CSRF_COOKIE]) res.cookie(CSRF_COOKIE, csrfToken, { ...cookieOptions(), httpOnly: false });
    return res.json({ csrfToken });
}

function requireCsrf(req, res, next) {
    if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) return next();
    const cookieToken = cookiesFromRequest(req)[CSRF_COOKIE];
    const headerToken = req.get('x-csrf-token');
    if (!cookieToken || !headerToken || cookieToken !== headerToken) {
        return res.status(403).json({ message: 'CSRF validation failed' });
    }
    const [nonce, signature, extra] = cookieToken.split('.');
    if (!nonce || !signature || extra) return res.status(403).json({ message: 'CSRF validation failed' });
    const expected = crypto.createHmac('sha256', getSecret()).update(`${nonce}.${req.authUser._id}`).digest();
    const supplied = Buffer.from(signature, 'base64url');
    if (expected.length !== supplied.length || !crypto.timingSafeEqual(expected, supplied)) {
        return res.status(403).json({ message: 'CSRF validation failed' });
    }
    return next();
}

function verifyToken(token) {
    if (typeof token !== 'string' || token.length > 4096) return null;
    const parts = token.split('.');
    if (parts.length !== 3) return null;

    let header;
    let payload;
    try {
        header = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'));
        payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
    } catch (_error) {
        return null;
    }

    if (header.alg !== 'HS256' || header.typ !== 'JWT' || payload.iss !== ISSUER) return null;
    const expected = crypto.createHmac('sha256', getSecret()).update(`${parts[0]}.${parts[1]}`).digest();
    let supplied;
    try {
        supplied = Buffer.from(parts[2], 'base64url');
    } catch (_error) {
        return null;
    }
    if (expected.length !== supplied.length || !crypto.timingSafeEqual(expected, supplied)) return null;

    const now = Math.floor(Date.now() / 1000);
    if (!Number.isInteger(payload.iat) || !Number.isInteger(payload.exp) || payload.exp <= now || payload.iat > now + 60) return null;
    if (payload.exp - payload.iat > TOKEN_TTL_SECONDS || typeof payload.sub !== 'string' || !ROLE_MODELS[payload.role]) return null;
    return payload;
}

const authenticate = async (req, res, next) => {
    const authorization = req.get('authorization') || '';
    const match = authorization.match(/^Bearer ([A-Za-z0-9_.-]+)$/);
    const cookieToken = cookiesFromRequest(req)[AUTH_COOKIE];
    const token = cookieToken || match?.[1];
    if (!token) return res.status(401).json({ message: 'Authentication required' });

    let claims;
    try {
        claims = verifyToken(token);
    } catch (_error) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
    if (!claims) return res.status(401).json({ message: 'Invalid or expired token' });

    try {
        const UserModel = ROLE_MODELS[claims.role];
        const user = await UserModel.findById(claims.sub);
        if (!user || user.role !== claims.role) return res.status(401).json({ message: 'Invalid or expired token' });
        req.authUser = user;
        req.authRole = user.role;
        req.authSchoolId = user.role === 'Admin' ? String(user._id) : String(user.school);
        return next();
    } catch (_error) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
};

const requireRoles = (...roles) => (req, res, next) => {
    if (!roles.includes(req.authRole)) return res.status(403).json({ message: 'Insufficient permissions' });
    return next();
};

const schoolScope = (param = 'id', roles = ['Admin']) => (req, res, next) => {
    if (!roles.includes(req.authRole)) return res.status(403).json({ message: 'Insufficient permissions' });
    if (String(req.params[param]) !== req.authSchoolId) return res.status(403).json({ message: 'School access denied' });
    return next();
};

function sameId(left, right) {
    return left != null && right != null && String(left._id || left) === String(right._id || right);
}

function modelScope(Model, { roles, param = 'id', kind }) {
    return async (req, res, next) => {
        if (!roles.includes(req.authRole)) return res.status(403).json({ message: 'Insufficient permissions' });
        try {
            const document = await Model.findById(req.params[param]);
            if (!document) return res.status(404).json({ message: 'Record not found' });
            let allowed = false;
            if (req.authRole === 'Admin') {
                const documentSchool = kind === 'admin' ? document._id : document.school;
                allowed = sameId(documentSchool, req.authUser._id);
            } else if (kind === 'student') {
                if (req.authRole === 'Student') allowed = sameId(document._id, req.authUser._id);
                if (req.authRole === 'Teacher') allowed = sameId(document.sclassName, req.authUser.teachSclass) && sameId(document.school, req.authUser.school);
            } else if (kind === 'teacher') {
                allowed = req.authRole === 'Teacher' && sameId(document._id, req.authUser._id);
            } else if (kind === 'class') {
                if (req.authRole === 'Teacher') allowed = sameId(document._id, req.authUser.teachSclass);
                if (req.authRole === 'Student') allowed = sameId(document._id, req.authUser.sclassName);
            } else if (kind === 'subject') {
                if (req.authRole === 'Teacher') allowed = sameId(document._id, req.authUser.teachSubject);
                if (req.authRole === 'Student') allowed = sameId(document.sclassName, req.authUser.sclassName);
            } else if (kind === 'notice' || kind === 'timetable' || kind === 'notification' || kind === 'complain') {
                allowed = sameId(document.school, req.authSchoolId);
                if (allowed && kind === 'notification') allowed = document.recipientRole === 'All' || document.recipientRole === req.authRole;
                if (allowed && req.authRole === 'Student' && kind === 'timetable') allowed = sameId(document.sclass, req.authUser.sclassName);
                if (allowed && req.authRole === 'Teacher' && kind === 'timetable') allowed = sameId(document.sclass, req.authUser.teachSclass);
            }
            if (!allowed) return res.status(403).json({ message: 'Record access denied' });
            req.scopedDocument = document;
            return next();
        } catch (_error) {
            return res.status(404).json({ message: 'Record not found' });
        }
    };
}

const classScope = (Model, { param = 'id', roles }) => async (req, res, next) => {
    if (!roles.includes(req.authRole)) return res.status(403).json({ message: 'Insufficient permissions' });
    try {
        const classDoc = await Model.findById(req.params[param]);
        if (!classDoc) return res.status(404).json({ message: 'Class not found' });
        const allowed = req.authRole === 'Admin'
            ? sameId(classDoc.school, req.authUser._id)
            : req.authRole === 'Teacher'
                ? sameId(classDoc._id, req.authUser.teachSclass) && sameId(classDoc.school, req.authUser.school)
                : sameId(classDoc._id, req.authUser.sclassName) && sameId(classDoc.school, req.authUser.school);
        if (!allowed) return res.status(403).json({ message: 'Class access denied' });
        req.scopedDocument = classDoc;
        return next();
    } catch (_error) {
        return res.status(404).json({ message: 'Class not found' });
    }
};

const academicWriteScope = (StudentModel, SubjectModel) => async (req, res, next) => {
    if (!['Admin', 'Teacher'].includes(req.authRole)) return res.status(403).json({ message: 'Insufficient permissions' });
    try {
        const student = await StudentModel.findById(req.params.id);
        if (!student) return res.status(404).json({ message: 'Student not found' });
        if (!sameId(student.school, req.authSchoolId)) return res.status(403).json({ message: 'School access denied' });
        if (req.authRole === 'Teacher') {
            if (!sameId(student.sclassName, req.authUser.teachSclass)) return res.status(403).json({ message: 'Class access denied' });
            const subjectId = req.body.subName || req.body.subId || req.authUser.teachSubject;
            if (!subjectId || !sameId(subjectId, req.authUser.teachSubject)) return res.status(403).json({ message: 'Subject access denied' });
            const subject = await SubjectModel.findById(subjectId);
            if (!subject || !sameId(subject.sclassName, student.sclassName) || !sameId(subject.school, req.authUser.school)) {
                return res.status(403).json({ message: 'Subject access denied' });
            }
        }
        req.scopedDocument = student;
        return next();
    } catch (_error) {
        return res.status(404).json({ message: 'Academic record not found' });
    }
};

function bindSchool(req, _res, next) {
    if (req.authRole === 'Admin') {
        req.body.adminID = req.authUser._id;
        req.body.school = req.authUser._id;
    }
    return next();
}

function ownIdentity(req, _res, next) {
    req.body.user = req.authUser._id;
    req.body.school = req.authSchoolId;
    req.body.userId = req.authUser._id;
    return next();
}

function safeSelfUpdate(allowedFields) {
    return (req, _res, next) => {
        if (req.authRole !== 'Admin') {
            const safeBody = {};
            for (const field of allowedFields) if (Object.hasOwn(req.body, field)) safeBody[field] = req.body[field];
            req.body = safeBody;
        }
        delete req.body.role;
        delete req.body._id;
        delete req.body.school;
        delete req.body.adminID;
        return next();
    };
}

module.exports = {
    authenticate,
    requireRoles,
    schoolScope,
    modelScope,
    classScope,
    academicWriteScope,
    bindSchool,
    ownIdentity,
    safeSelfUpdate,
    issueToken,
    setAuthCookies,
    clearAuthCookies,
    getCsrfToken,
    requireCsrf,
    validateTokenConfig,
};

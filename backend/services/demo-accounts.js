const bcrypt = require('bcrypt');
const Admin = require('../models/adminSchema.js');
const Teacher = require('../models/teacherSchema.js');
const Student = require('../models/studentSchema.js');
const Sclass = require('../models/sclassSchema.js');
const Subject = require('../models/subjectSchema.js');

function demoConfig() {
    if (process.env.DEMO_MODE_ENABLED !== 'true') return null;

    const required = [
        'DEMO_SCHOOL_NAME',
        'DEMO_ADMIN_EMAIL', 'DEMO_ADMIN_PASSWORD',
        'DEMO_TEACHER_EMAIL', 'DEMO_TEACHER_PASSWORD',
        'DEMO_STUDENT_NAME', 'DEMO_STUDENT_ROLL_NUM', 'DEMO_STUDENT_PASSWORD',
    ];
    const missing = required.filter((key) => !process.env[key]?.trim());
    if (missing.length) throw new Error(`Demo mode is enabled but these backend settings are missing: ${missing.join(', ')}`);

    for (const key of ['DEMO_ADMIN_EMAIL', 'DEMO_TEACHER_EMAIL']) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(process.env[key].trim())) {
            throw new Error(`${key} must be a valid email address.`);
        }
    }
    for (const key of ['DEMO_ADMIN_PASSWORD', 'DEMO_TEACHER_PASSWORD', 'DEMO_STUDENT_PASSWORD']) {
        if (process.env[key].length < 12 || process.env[key].length > 200) {
            throw new Error(`${key} must contain 12 to 200 characters.`);
        }
    }
    const rollNum = Number(process.env.DEMO_STUDENT_ROLL_NUM);
    if (!Number.isSafeInteger(rollNum) || rollNum < 1) {
        throw new Error('DEMO_STUDENT_ROLL_NUM must be a positive integer.');
    }

    return {
        schoolName: process.env.DEMO_SCHOOL_NAME.trim(),
        adminEmail: process.env.DEMO_ADMIN_EMAIL.trim().toLowerCase(),
        adminPassword: process.env.DEMO_ADMIN_PASSWORD,
        teacherEmail: process.env.DEMO_TEACHER_EMAIL.trim().toLowerCase(),
        teacherPassword: process.env.DEMO_TEACHER_PASSWORD,
        studentName: process.env.DEMO_STUDENT_NAME.trim(),
        studentRollNum: rollNum,
        studentPassword: process.env.DEMO_STUDENT_PASSWORD,
    };
}

async function ensureDemoAccounts() {
    const config = demoConfig();
    if (!config) return;

    let admin = await Admin.findOne({ email: config.adminEmail });
    const schoolOwner = await Admin.findOne({ schoolName: config.schoolName });
    if ((admin && admin.schoolName !== config.schoolName) || (schoolOwner && String(schoolOwner._id) !== String(admin?._id))) {
        throw new Error('Demo account settings conflict with an existing school account. Choose dedicated demo identities and a unique demo school name.');
    }
    if (!admin) admin = new Admin({ name: 'EduFlow Demo Administrator', email: config.adminEmail, schoolName: config.schoolName, role: 'Admin' });
    admin.isDemo = true;
    admin.password = await bcrypt.hash(config.adminPassword, 10);
    await admin.save();

    let demoClass = await Sclass.findOne({ school: admin._id, sclassName: 'Demo Class' });
    if (!demoClass) demoClass = await Sclass.create({ school: admin._id, sclassName: 'Demo Class' });

    let subject = await Subject.findOne({ school: admin._id, sclassName: demoClass._id, subCode: 'DEMO' });
    if (!subject) subject = await Subject.create({ school: admin._id, sclassName: demoClass._id, subName: 'Demo Subject', subCode: 'DEMO', sessions: '1' });

    let teacher = await Teacher.findOne({ email: config.teacherEmail });
    if (teacher && String(teacher.school) !== String(admin._id)) {
        throw new Error('DEMO_TEACHER_EMAIL belongs to an account outside the demo school. Choose a dedicated demo email.');
    }
    if (!teacher) teacher = new Teacher({ email: config.teacherEmail, role: 'Teacher' });
    teacher.name = 'EduFlow Demo Teacher';
    teacher.password = await bcrypt.hash(config.teacherPassword, 10);
    teacher.school = admin._id;
    teacher.teachSclass = demoClass._id;
    teacher.teachSubject = subject._id;
    await teacher.save();
    await Subject.updateOne({ _id: subject._id }, { $set: { teacher: teacher._id } });

    let student = await Student.findOne({ school: admin._id, rollNum: config.studentRollNum });
    if (student && String(student.sclassName) !== String(demoClass._id)) {
        throw new Error('DEMO_STUDENT_ROLL_NUM belongs to a different class in the demo school. Choose an unused demo roll number.');
    }
    if (!student) student = new Student({ school: admin._id, rollNum: config.studentRollNum, role: 'Student' });
    student.name = config.studentName;
    student.password = await bcrypt.hash(config.studentPassword, 10);
    student.sclassName = demoClass._id;
    await student.save();
}

module.exports = { ensureDemoAccounts, demoConfig };

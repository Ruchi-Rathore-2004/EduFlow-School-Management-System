const { demoConfig } = require('../services/demo-accounts.js');
const { adminLogIn } = require('./admin-controller.js');
const { teacherLogIn } = require('./teacher-controller.js');
const { studentLogIn } = require('./student_controller.js');

const loginHandlers = { Admin: adminLogIn, Teacher: teacherLogIn, Student: studentLogIn };

function demoLogIn(req, res) {
    const config = demoConfig();
    if (!config) return res.status(404).json({ message: 'Demo access is not enabled' });
    const role = req.body?.role;
    if (!loginHandlers[role]) return res.status(400).json({ message: 'A valid demo role is required' });

    req.body = role === 'Admin'
        ? { email: config.adminEmail, password: config.adminPassword }
        : role === 'Teacher'
            ? { email: config.teacherEmail, password: config.teacherPassword }
            : { studentName: config.studentName, rollNum: config.studentRollNum, password: config.studentPassword };
    return loginHandlers[role](req, res);
}

module.exports = { demoLogIn };

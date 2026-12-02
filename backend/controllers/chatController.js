const Student = require('../models/studentSchema');
const Teacher = require('../models/teacherSchema');
const SClass = require('../models/sclassSchema');
const Subject = require('../models/subjectSchema');

// Fast count helper with 500ms timeout guard
const getFastCount = (model, filter) => {
    return Promise.race([
        model.countDocuments(filter).exec(),
        new Promise(resolve => setTimeout(() => resolve(0), 500))
    ]).catch(() => 0);
};

const chatWithAI = async (req, res) => {
    try {
        const { message } = req.body;
        const userRole = req.authRole;
        const history = req.body.history;
        const apiKey = process.env.NVIDIA_API_KEY;

        if (typeof message !== 'string' || !message.trim() || message.length > 2000) {
            return res.status(400).json({ message: 'Message must be 1–2000 characters' });
        }
        if (history !== undefined && (!Array.isArray(history) || history.length > 20 || history.some((item) => !item || typeof item.text !== 'string' || item.text.length > 1500))) {
            return res.status(400).json({ message: 'Conversation history is invalid or too long' });
        }

        // Query MongoDB database counts safely
        let studentCount = 0, teacherCount = 0, classCount = 0, subjectCount = 0;
        try {
            const schoolFilter = { school: req.authSchoolId };
            const classFilter = ['Student', 'Teacher'].includes(req.authRole)
                ? { _id: req.authRole === 'Student' ? req.authUser.sclassName : req.authUser.teachSclass }
                : schoolFilter;
            const studentFilter = req.authRole === 'Student'
                ? { _id: req.authUser._id }
                : req.authRole === 'Teacher'
                    ? { school: req.authSchoolId, sclassName: req.authUser.teachSclass }
                    : schoolFilter;
            const teacherFilter = req.authRole === 'Student'
                ? { school: req.authSchoolId, teachSclass: req.authUser.sclassName }
                : schoolFilter;
            const subjectFilter = req.authRole === 'Student'
                ? { school: req.authSchoolId, sclassName: req.authUser.sclassName }
                : req.authRole === 'Teacher'
                    ? { _id: req.authUser.teachSubject }
                    : schoolFilter;
            [studentCount, teacherCount, classCount, subjectCount] = await Promise.all([
                getFastCount(Student, studentFilter),
                getFastCount(Teacher, teacherFilter),
                getFastCount(SClass, classFilter),
                getFastCount(Subject, subjectFilter)
            ]);
        } catch (dbErr) {
            console.error("Chat metrics unavailable");
        }

        const systemPrompt = `You are EduFlow AI, an intelligent, polite, and helpful AI assistant for the EduFlow Smart School Management System.
Current School System Metrics:
- Total Registered Students: ${studentCount}
- Total Faculty Teachers: ${teacherCount}
- Total Active Classes: ${classCount}
- Total Subjects: ${subjectCount}

Assisting user with role: ${userRole || 'User'}.
Answer academic questions, school statistics, attendance policies, study topics, coding questions, and EduFlow portal guidance accurately. Keep answers concise and helpful.`;

        // 1. Send user's actual message to NVIDIA AI API if API key is configured
        if (apiKey && apiKey.trim() && apiKey.trim().length > 10) {
            try {
                const apiRes = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${apiKey.trim()}`,
                    },
                    body: JSON.stringify({
                        model: "meta/llama-3.1-8b-instruct",
                        messages: [
                            { role: "system", content: systemPrompt },
                            ...(history || []).map(h => ({
                                role: h.sender === 'user' ? 'user' : 'assistant',
                                content: h.text
                            })),
                            { role: "user", content: message }
                        ],
                        temperature: 0.6,
                        top_p: 0.7,
                        max_tokens: 1024,
                    }),
                });

                if (apiRes.ok) {
                    const data = await apiRes.json();
                    const reply = data.choices?.[0]?.message?.content;
                    if (reply && reply.trim()) {
                        return res.json({ reply: reply.trim() });
                    }
                } else {
                    console.warn(`NVIDIA API response status ${apiRes.status}`);
                }
            } catch (apiErr) {
                console.error('NVIDIA API connection failed');
            }
        }

        // 2. Intelligent Dynamic Response Handler (answers questions dynamically based on query intent & real database records)
        const q = message.toLowerCase().trim();
        let reply = "";

        if (q === "hello" || q.startsWith("hello") || q === "hi" || q.startsWith("hi ") || q.startsWith("hey")) {
            reply = `Hello! I am EduFlow AI Assistant. How can I help you with your ${userRole || 'school'} tasks, attendance, or academic questions today?`;
        }
        else if (q.includes("total") && (q.includes("student") || q.includes("no.") || q.includes("number") || q.includes("count"))) {
            reply = `There are currently ${studentCount} registered student(s) in the EduFlow School System.`;
        }
        else if (q.includes("how many student") || q.includes("number of student") || q.includes("student count")) {
            reply = `The system currently has ${studentCount} registered student(s) across ${classCount} class(es).`;
        }
        else if (q.includes("teacher") || q.includes("faculty")) {
            reply = `EduFlow currently has ${teacherCount} faculty teacher(s) assigned to ${subjectCount} subject(s).`;
        }
        else if (q.includes("who are you") || q.includes("what are you") || q.includes("your name") || q.includes("identity")) {
            reply = "I am EduFlow AI, your intelligent assistant built into the EduFlow Smart School Management System to assist admins, teachers, and students.";
        }
        else if (q.includes("javascript") || q.includes("js")) {
            reply = "JavaScript is a dynamic, high-level programming language used to build modern interactive web applications. In EduFlow, JavaScript powers both our Node.js/Express backend server and our React frontend user interface!";
        }
        else if (q.includes("attendance")) {
            reply = "Attendance in EduFlow is recorded per subject by class teachers. You can view subject-wise attendance percentages, detailed session logs, and download reports in PDF or Excel format.";
        }
        else if (q.includes("mark") || q.includes("result") || q.includes("grade") || q.includes("score")) {
            reply = "Exam marks and grades are uploaded by subject teachers. Students can check their performance dashboard for visual progress charts and subject score breakdowns.";
        }
        else if (q.includes("timetable") || q.includes("schedule") || q.includes("calendar") || q.includes("period")) {
            reply = "You can view your weekly class routine, subject periods, and assigned classroom locations under the Academic Timetable section.";
        }
        else if (q.includes("notice") || q.includes("announcement")) {
            reply = "School announcements and notices are posted by Administrators and are instantly visible to all staff and students in the Notices tab.";
        }
        else if (q.includes("password") || q.includes("reset") || q.includes("login") || q.includes("profile")) {
                reply = "You can update your account details in the Profile section. Self-service password reset is currently unavailable; contact your school administrator.";
        }
        else {
            reply = `I'm EduFlow AI Assistant. Regarding "${message}": I can help you with student records (${studentCount} enrolled), teacher details (${teacherCount} faculty), class timetables, attendance tracking, exam results, and programming topics!`;
        }

        return res.json({ reply });

    } catch (err) {
        console.error('Chat request failed');
        return res.status(500).json({ message: 'Error processing chat message' });
    }
};

module.exports = { chatWithAI };

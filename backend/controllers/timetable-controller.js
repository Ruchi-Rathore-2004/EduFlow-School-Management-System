const Timetable = require('../models/timetableSchema.js');

const addTimetableItem = async (req, res) => {
    try {
        const item = new Timetable(req.body);
        const result = await item.save();
        const populated = await Timetable.findById(result._id)
            .populate('sclass', 'sclassName')
            .populate('subject', 'subName')
            .populate('teacher', 'name');
        res.status(200).send(populated);
    } catch (err) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const getTimetableByClass = async (req, res) => {
    try {
        const items = await Timetable.find({ sclass: req.params.id })
            .populate('sclass', 'sclassName')
            .populate('subject', 'subName')
            .populate('teacher', 'name');
        if (items.length > 0) {
            res.send(items);
        } else {
            res.send({ message: "No timetable entries found" });
        }
    } catch (err) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const getTimetableBySchool = async (req, res) => {
    try {
        const items = await Timetable.find({ school: req.params.id })
            .populate('sclass', 'sclassName')
            .populate('subject', 'subName')
            .populate('teacher', 'name');
        if (items.length > 0) {
            res.send(items);
        } else {
            res.send({ message: "No timetable entries found" });
        }
    } catch (err) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const deleteTimetableItem = async (req, res) => {
    try {
        const result = await Timetable.findByIdAndDelete(req.params.id);
        res.send(result);
    } catch (err) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

module.exports = {
    addTimetableItem,
    getTimetableByClass,
    getTimetableBySchool,
    deleteTimetableItem
};

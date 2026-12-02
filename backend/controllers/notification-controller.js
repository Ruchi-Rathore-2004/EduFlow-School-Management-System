const Notification = require('../models/notificationSchema.js');

const createNotification = async (req, res) => {
    try {
        const notification = new Notification(req.body);
        const result = await notification.save();
        res.status(200).send(result);
    } catch (err) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const getNotifications = async (req, res) => {
    try {
        const { schoolId } = req.params;
        const { role } = req.query;

        const filter = { school: schoolId };
        if (role) {
            filter.recipientRole = { $in: ['All', role] };
        }

        const notifications = await Notification.find(filter).sort({ createdAt: -1 });
        res.status(200).send(notifications);
    } catch (err) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const markNotificationRead = async (req, res) => {
    try {
        const { id } = req.params;
        const { userId } = req.body;

        const notification = await Notification.findById(id);
        if (!notification) {
            return res.status(404).json({ message: "Notification not found" });
        }

        if (userId && !notification.readBy.includes(userId)) {
            notification.readBy.push(userId);
            await notification.save();
        }

        res.status(200).send(notification);
    } catch (err) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

module.exports = {
    createNotification,
    getNotifications,
    markNotificationRead,
};

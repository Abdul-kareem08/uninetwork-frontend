
import api from './axiosConfig';

// Get all notifications for a user
export const getUserNotifications = async (userId) => {
    const response = await api.get(
        `/notifications/user/${userId}`
    );

    return response.data;
};

// Get unread notification count
export const getUnreadCount = async (userId) => {
    const response = await api.get(
        `/notifications/user/${userId}/unread-count`
    );

    return response.data;
};

// Mark one notification as read
export const markNotificationAsRead = async (
    notificationId,
    userId
) => {
    const response = await api.put(
        `/notifications/${notificationId}/read?userId=${userId}`
    );

    return response.data;
};

// Mark all notifications as read
export const markAllNotificationsAsRead = async (userId) => {
    const response = await api.put(
        `/notifications/user/${userId}/read-all`
    );

    return response.data;
};

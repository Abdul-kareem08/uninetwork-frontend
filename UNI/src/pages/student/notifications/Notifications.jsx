
import React, { useState, useEffect } from 'react';
import './Notifications.css';

import { useAuth } from '../../auth/AuthContext';

import {
    getUserNotifications,
    getUnreadCount,
    markNotificationAsRead,
    markAllNotificationsAsRead
} from '../../../api/notificationApi';

function Notifications() {

    const { user, loading: authLoading } = useAuth();

    const userId = user?.userId;

    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);

    const [activeTab, setActiveTab] = useState('All');

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [processingId, setProcessingId] = useState(null);
    const [markingAll, setMarkingAll] = useState(false);

    // Fetch notifications
    const fetchNotifications = async () => {
        if (!userId) return;

        try {
            setLoading(true);
            setError('');

            const data = await getUserNotifications(userId);
            const countData = await getUnreadCount(userId);

            setNotifications(data);
            setUnreadCount(countData.unreadCount);

        } catch (err) {
            console.error('Failed to fetch notifications:', err);

            setError(
                err.response?.data?.message ||
                'Failed to load notifications. Please try again.'
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (authLoading) return;

        if (userId) {
            fetchNotifications();
        } else {
            setLoading(false);
            setError('Please login to view your notifications.');
        }
    }, [userId, authLoading]);

    // Mark one notification as read
    const handleMarkAsRead = async (notificationId) => {
        if (!userId) return;

        try {
            setProcessingId(notificationId);

            await markNotificationAsRead(
                notificationId,
                userId
            );

            await fetchNotifications();

        } catch (err) {
            console.error('Failed to mark notification as read:', err);

            setError(
                'Failed to update notification. Please try again.'
            );

        } finally {
            setProcessingId(null);
        }
    };

    // Mark all notifications as read
    const handleMarkAllAsRead = async () => {
        if (!userId) return;

        try {
            setMarkingAll(true);
            setError('');

            await markAllNotificationsAsRead(userId);

            await fetchNotifications();

        } catch (err) {
            console.error('Failed to mark all as read:', err);

            setError(
                'Failed to mark all notifications as read.'
            );

        } finally {
            setMarkingAll(false);
        }
    };

    // Notification counts
    const totalCount = notifications.length;

    const readCount = notifications.filter(
        notification => notification.read
    ).length;

    // Filter notifications
    const filteredNotifications =
        activeTab === 'All'
            ? notifications
            : activeTab === 'Unread'
                ? notifications.filter(
                    notification => !notification.read
                )
                : notifications.filter(
                    notification => notification.read
                );

    // Get notification icon
    const getNotificationIcon = (type) => {

        switch (type) {

            case 'TEAM_INVITATION':
                return 'bi-people';

            case 'INVITATION_ACCEPTED':
                return 'bi-check-circle';

            case 'INVITATION_REJECTED':
                return 'bi-x-circle';

            case 'PROJECT_UPDATE':
                return 'bi-folder';

            case 'TEAM_UPDATE':
                return 'bi-people-fill';

            case 'MESSAGE':
                return 'bi-chat-dots';

            default:
                return 'bi-bell';
        }
    };

    // Get notification category
    const getNotificationCategory = (type) => {

        switch (type) {

            case 'TEAM_INVITATION':
                return 'Team Invitation';

            case 'INVITATION_ACCEPTED':
                return 'Invitation Accepted';

            case 'INVITATION_REJECTED':
                return 'Invitation Rejected';

            case 'PROJECT_UPDATE':
                return 'Project Update';

            case 'TEAM_UPDATE':
                return 'Team Update';

            case 'MESSAGE':
                return 'New Message';

            default:
                return 'General Notification';
        }
    };

    // Format notification date
    const formatDate = (date) => {

        if (!date) return 'Date unavailable';

        return new Date(date).toLocaleString();
    };

    if (authLoading || loading) {
        return (
            <div className="notifications-page">
                <div className="notifications-loading">
                    <div className="spinner-border text-primary"></div>
                    <p>Loading notifications...</p>
                </div>
            </div>
        );
    }

    if (!userId) {
        return (
            <div className="notifications-page">
                <div className="alert alert-danger">
                    Please login to view your notifications.
                </div>
            </div>
        );
    }

    return (

        <div className="notifications-page">

            {/* Header */}
            <div className="notifications-header">

                <div>
                    <h2>Notifications</h2>

                    <p>
                        Stay updated with your projects, teams and activities.
                    </p>
                </div>

                <div className="notification-summary">

                    <div className="notification-summary-icon">
                        <i className="bi bi-bell"></i>
                    </div>

                    <div>
                        <strong>{unreadCount}</strong>
                        <span>Unread notifications</span>
                    </div>

                </div>

            </div>

            {/* Statistics */}
            <div className="notification-stats">

                <div className="notification-stat-card">
                    <span>Total Notifications</span>
                    <h3>{totalCount}</h3>
                    <i className="bi bi-bell"></i>
                </div>

                <div className="notification-stat-card unread-stat">
                    <span>Unread</span>
                    <h3>{unreadCount}</h3>
                    <i className="bi bi-envelope"></i>
                </div>

                <div className="notification-stat-card read-stat">
                    <span>Read</span>
                    <h3>{readCount}</h3>
                    <i className="bi bi-envelope-open"></i>
                </div>

            </div>

            {/* Error */}
            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {/* Main Content */}
            <div className="notifications-container">

                <div className="notifications-toolbar">

                    <div className="notification-tabs">

                        {['All', 'Unread', 'Read'].map(tab => (

                            <button
                                key={tab}
                                className={
                                    activeTab === tab
                                        ? 'notification-tab active'
                                        : 'notification-tab'
                                }
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab}

                                <span>
                                    {tab === 'All'
                                        ? totalCount
                                        : tab === 'Unread'
                                            ? unreadCount
                                            : readCount}
                                </span>

                            </button>

                        ))}

                    </div>

                    <button
                        className="mark-all-btn"
                        onClick={handleMarkAllAsRead}
                        disabled={unreadCount === 0 || markingAll}
                    >
                        <i className="bi bi-check2-all"></i>

                        {markingAll
                            ? 'Processing...'
                            : 'Mark all as read'}
                    </button>

                </div>

                {/* Notification List */}
                <div className="notifications-list">

                    {filteredNotifications.length === 0 ? (

                        <div className="notifications-empty">

                            <i className="bi bi-bell-slash"></i>

                            <h4>No notifications found</h4>

                            <p>
                                Your notifications will appear here when
                                there is new activity.
                            </p>

                        </div>

                    ) : (

                        filteredNotifications.map(notification => (

                            <div
                                className={`notification-item ${
                                    notification.read ? 'is-read' : 'is-unread'
                                }`}
                                key={notification.id}
                            >

                                <div className="notification-icon">
                                    <i className={`bi ${
                                        getNotificationIcon(notification.type)
                                    }`}></i>
                                </div>

                                <div className="notification-content">

                                    <div className="notification-title-row">

                                        <h4>{notification.title}</h4>

                                        {!notification.read && (
                                            <span className="unread-dot"></span>
                                        )}

                                    </div>

                                    <p>{notification.message}</p>

                                    <div className="notification-meta">

                                        <span>
                                            <i className="bi bi-clock"></i>
                                            {' '}
                                            {formatDate(notification.createdAt)}
                                        </span>

                                        <span className="notification-category">
                                            {getNotificationCategory(
                                                notification.type
                                            )}
                                        </span>

                                    </div>

                                </div>

                                <div className="notification-actions">

                                    {!notification.read && (

                                        <button
                                            className="mark-read-btn"
                                            onClick={() =>
                                                handleMarkAsRead(notification.id)
                                            }
                                            disabled={
                                                processingId === notification.id
                                            }
                                        >
                                            {processingId === notification.id
                                                ? 'Saving...'
                                                : 'Mark as read'}
                                        </button>

                                    )}

                                    {notification.read && (
                                        <span className="read-label">
                                            <i className="bi bi-check2-circle"></i>
                                            Read
                                        </span>
                                    )}

                                </div>

                            </div>

                        ))

                    )}

                </div>

            </div>

        </div>

    );
}

export default Notifications;

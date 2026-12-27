
import api from './axiosConfig';

export const getStudentDashboard = async (userId) => {
    const response = await api.get(`/students/${userId}/dashboard`);
    return response.data;
};

export const getStudentRecentProjects = async (userId) => {
    const response = await api.get(
        `/students/${userId}/recent-projects`
    );
    return response.data;
};

export const getStudentProfile = async (userId) => {
    const response = await api.get(`/students/${userId}/profile`);
    return response.data;
};

export const updateStudentProfile = async (userId, profileData) => {
    const response = await api.put(
        `/students/${userId}/profile`,
        profileData
    );
    return response.data;
};

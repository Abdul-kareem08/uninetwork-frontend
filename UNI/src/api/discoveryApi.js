
import api from "./axiosConfig";

// Create a new project
export const createProject = (userId, projectData) => {
    return api.post(`/projects/create/${userId}`, projectData);
};

// Get all open projects
export const getOpenProjects = () => {
    return api.get("/projects/open");
};

// Get projects created by a student
export const getStudentProjects = (userId) => {
    return api.get(`/projects/student/${userId}`);
};

// Get matching students and suggested teams
export const getProjectMatches = async (projectId) => {
    const response = await api.get(`/projects/${projectId}/matches`);

    return response.data;
};

// Send invitations to selected team members
export const sendTeamInvitations = (projectId, ownerId, studentIds) => {
    return api.post(
        `/projects/${projectId}/invitations/${ownerId}`,
        studentIds
    );
};

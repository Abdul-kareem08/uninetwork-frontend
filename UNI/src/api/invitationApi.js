
import api from './axiosConfig';

export const getStudentInvitations = async (studentId) => {
    const response = await api.get(
        `/invitations/student/${studentId}`
    );

    return response.data;
};

export const respondToInvitation = async (
    invitationId,
    studentId,
    accepted,
    responseMessage = ''
) => {
    const response = await api.put(
        `/invitations/${invitationId}/respond?studentId=${studentId}`,
        {
            accepted,
            responseMessage
        }
    );

    return response.data;
};

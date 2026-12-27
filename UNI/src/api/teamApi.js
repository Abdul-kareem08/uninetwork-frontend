import api from './axiosConfig';

// Get all teams for a student
export const getStudentTeams = async (userId) => {
  const response = await api.get(
    `/teams/student/${userId}`
  );

  return response.data;
};
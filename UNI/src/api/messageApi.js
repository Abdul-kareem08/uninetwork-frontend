import api from './axiosConfig';

// Get all messages for a team
export const getTeamMessages = async (teamId, userId) => {
  const response = await api.get(
    `/messages/team/${teamId}`,
    {
      params: { userId }
    }
  );

  return response.data;
};

// Send a message to a team
export const sendTeamMessage = async (
  teamId,
  userId,
  content
) => {
  const response = await api.post(
    `/messages/team/${teamId}`,
    content,
    {
      params: { userId },
      headers: {
        'Content-Type': 'text/plain'
      }
    }
  );

  return response.data;
};
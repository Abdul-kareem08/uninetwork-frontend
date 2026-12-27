import api from './axiosConfig';

export const getAllOpenProjects = async () => {
  const response = await api.get('/projects/open');
  return response.data;
};
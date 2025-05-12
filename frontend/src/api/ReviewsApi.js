import API from './AxiosInstance';

export const getUserReviews = () => API.get('/reviews/user/me');


export const selectIsAuthenticated = (s) => s.auth.isAuthenticated;
export const selectUser = (s) => s.auth.user;
export const selectUserRole = (s) => s.auth.user?.role;
export const selectUserId = (s) => s.auth.user?.id;
export const selectMuseumId = (s) => s.auth.user?.museum_id;
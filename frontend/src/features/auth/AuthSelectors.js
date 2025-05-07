export const selectCurrentUser     = state => state.auth.user;
export const selectUserRole        = state => state.auth.user?.role;
export const selectUserId          = state => state.auth.user?.id;
export const selectMuseumId        = state => state.auth.user?.museum_id;
export const selectIsAuthenticated = state => state.auth.isAuthenticated;

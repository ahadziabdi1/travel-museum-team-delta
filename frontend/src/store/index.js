import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "@/features/ui/UISlice";
import authReducer from "@/features/auth/AuthSlice";


export const store = configureStore({
  reducer: {
    ui: uiReducer,
    auth: authReducer,

  },
});
export default store;








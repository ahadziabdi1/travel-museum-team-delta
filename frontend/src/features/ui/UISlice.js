import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedTab: "exhibitions",
  isSidebarOpen: true,
  activeModal: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setSelectedTab: (state, action) => {
      state.selectedTab = action.payload;
    },
    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
    openModal: (state, action) => {
      state.activeModal = action.payload;
    },
    closeModal: (state) => {
      state.activeModal = null;
    },
  },
});

export const { setSelectedTab, toggleSidebar, openModal, closeModal } = uiSlice.actions;
export default uiSlice.reducer;

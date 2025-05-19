import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedTab: "dashboard",
  isSidebarOpen: true,
  activeModal: null,

  formVisible: false,
  formType: null,      //user, museum, etc 
  selectedEntity: null,    //podaci
  readOnly: false, 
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
    openForm: (state, action) => {
      state.formVisible = true;
      state.formType = action.payload.formType;
      state.selectedEntity = action.payload.data || null;
      state.readOnly = action.payload.readOnly || false;
    },
    closeForm: (state) => {
      state.formVisible = false;
      state.formType = null;
      state.selectedEntity = null;
    },
  },
});

export const {
  setSelectedTab,
  toggleSidebar,
  openModal,
  closeModal,
  openForm,
  closeForm,
  setSelectedEntity, 
} = uiSlice.actions;

export default uiSlice.reducer;

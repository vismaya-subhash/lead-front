import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  businessUnitId: "",
  businessUnitName: "",
};

const businessUnitSlice = createSlice({
  name: "businessUnit",
  initialState,
  reducers: {
    setBusinessUnitId(state, action) {
      state.businessUnitId = action.payload || "";
    },
    setBusinessUnitName(state, action) {
      state.businessUnitName = action.payload || "";
    },
    clearBusinessUnit(state) {
      state.businessUnitId = "";
      state.businessUnitName = "";
    },
  },
});

export const { setBusinessUnitId, setBusinessUnitName, clearBusinessUnit } =
  businessUnitSlice.actions;

export default businessUnitSlice.reducer;

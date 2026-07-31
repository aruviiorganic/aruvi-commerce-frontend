import { createSlice } from "@reduxjs/toolkit";

interface LoadingState {
    loadingCount: number;
}

const initialState: LoadingState = {
    loadingCount: 0,
};

const loadingSlice = createSlice({
    name: "loading",

    initialState,

    reducers: {

        startLoading(state) {
            state.loadingCount += 1;
        },

        stopLoading(state) {

            if (state.loadingCount > 0) {
                state.loadingCount -= 1;
            }

        },

    },
});

export const {
    startLoading,
    stopLoading,
} = loadingSlice.actions;

export default loadingSlice.reducer;
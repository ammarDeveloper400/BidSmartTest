import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  files: [],
};

const fileUploadSlice = createSlice({
  name: "fileUpload",
  initialState,
  reducers: {
    addFile(state, action) {
      console.log(action.payload);
      if (action.payload.replaceFile) {
        action.payload.files.forEach((file) => state.files.push(file));
      } else {
        state.files.push(action.payload);
      }
    },
    addFiles(state, action) {
      state.files = [...state.files, ...action.payload];
    },
    renameFile(state, action) {
      console.log("action.payload", action.payload);

      const file_to_update = state.files.find(
        (file) => file.file_id === action.payload.file_id
      );

      if (file_to_update) {
        console.log("file_to_update", file_to_update);

        if (action.payload.filename) {
          file_to_update.file_metadata.tracevault_filename =
            action.payload.filename;
        }
        if (action.payload.project_scope) {
          file_to_update.file_metadata.project_scope =
            action.payload.project_scope;
          file_to_update.project_scope = action.payload.project_scope;
        }
        if (action.payload.project_type) {
          file_to_update.file_metadata.project_type =
            action.payload.project_type;
          file_to_update.project_type = action.payload.project_type;
        }
        if (action.payload.zip_code) {
          file_to_update.file_metadata.zip_code = action.payload.zip_code;
          file_to_update.zip_code = action.payload.zip_code;
        }
        if (action.payload.file_tags) {
          file_to_update.file_metadata.file_tags = action.payload.file_tags;
        }
      }
    },
    removeFile(state, action) {
      state.files.splice(action.payload, 1);
    },
    clearFiles(state) {
      state.files = [];
    },
  },
});

export const { addFile, addFiles, removeFile, clearFiles, renameFile } =
  fileUploadSlice.actions;

export default fileUploadSlice.reducer;

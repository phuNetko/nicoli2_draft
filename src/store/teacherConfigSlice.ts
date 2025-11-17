import { createSlice, PayloadAction } from '@reduxjs/toolkit';
// import { FiscalYearState, GradeState, GroupState } from '@/types/teacherTypes';

export interface TeacherState {
  grades: any[];
  group: any[];
  fiscalYears: any[];
  defaultAvt?: any;
}

const initialState: TeacherState = {
  grades: [],
  group: [],
  fiscalYears: [],
  defaultAvt: undefined,
};

const teacherConfigSlice = createSlice({
  name: 'teacher',
  initialState: initialState,
  reducers: {
    setGrades: (state: TeacherState, { payload }: PayloadAction<any[]>) => {
      state.grades = payload;
    },

    setGroup: (state: TeacherState, { payload }: PayloadAction<any[]>) => {
      state.group = payload;
    },

    setFiscalYears: (state: TeacherState, { payload }: PayloadAction<any[]>) => {
      state.fiscalYears = payload;
    },
    setDefaultAvt: (state: TeacherState, { payload }: PayloadAction<any>) => {
      state.defaultAvt = payload;
    },

    deleteTeacher: () => {
      return {
        ...initialState,
      };
    },
  },
});

export const { setGrades, setGroup, setFiscalYears, deleteTeacher, setDefaultAvt } = teacherConfigSlice.actions;

export default teacherConfigSlice.reducer;

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
// import { QuestionItems } from '@/utils/helpers/ConvertQuestion';

export interface StudentState {
  info: {
    age: number;
    className: string;
    studentNum: '' | number;
    gradeName: string;
    studentId: string | number;
    hasFeedback: boolean;
    availableSurvey: boolean;
    schoolCity: string;
    schoolId: string;
    schoolType: string;
  };
  currnetNotice: number;
  currentQuestion: number;
  stepQuestion: number;
  questions: any[];
  answers: (number | '')[];
  feedback: [number | null, string[] | null, boolean][];
  allAnswered: boolean;
  studentIdDoingSurvey: string | number;
}

const initialState: StudentState = {
  info: {
    age: 0,
    className: '',
    gradeName: '',
    studentNum: '',
    studentId: '',
    hasFeedback: false,
    schoolCity: '',
    schoolId: '',
    schoolType: '',
    availableSurvey: false,
  },
  currnetNotice: 0,
  currentQuestion: 0,
  stepQuestion: 0,
  questions: [],
  answers: [],
  feedback: [],
  allAnswered: false,
  studentIdDoingSurvey: '',
};

const studentConfigSlice = createSlice({
  name: 'student',
  initialState: initialState,
  reducers: {
    resetStudent() {
      return {
        ...initialState,
      };
    },
    setCurrentNotice(state: StudentState, { payload }: PayloadAction<number>) {
      state.currnetNotice = payload;
    },

    setCurrentQuestion: (state: StudentState, { payload }: PayloadAction<number>) => {
      state.currentQuestion = payload;
    },

    setQuestions: (state: StudentState, { payload }: PayloadAction<any[]>) => {
      state.questions = payload;
    },
    setAnswers: (state: StudentState, { payload }: PayloadAction<(number | '')[]>) => {
      state.answers = payload;
    },
    setAnswer: (
      state: StudentState,
      {
        payload,
      }: PayloadAction<{
        index: number;
        value: number | '';
      }>,
    ) => {
      state.answers[payload.index] = payload.value;
    },

    setInfo(
      state: StudentState,
      {
        payload,
      }: PayloadAction<{
        age: number;
        className: string;
        studentNum: '' | number;
        gradeName: string;
        studentId: string | number;
        hasFeedback: boolean;
        availableSurvey: boolean;
        schoolCity: string;
        schoolId: string;
        schoolType: string;
      }>,
    ) {
      state.info = payload;
    },

    setStudentIdDoingSurvey(state: StudentState, { payload }: PayloadAction<string | number>) {
      state.studentIdDoingSurvey = payload;
    },

    resetAnswers: (state: StudentState) => {
      state.answers = initialState.answers;
    },

    setFeedback: (
      state: StudentState,
      {
        payload,
      }: PayloadAction<{
        feedback: [number | null, string[] | null, boolean][];
      }>,
    ) => {
      state.feedback = payload.feedback;
    },

    deleteStudent: (
      state: StudentState,
      {
        payload,
      }: PayloadAction<{
        isRemember: boolean;
      }>,
    ) => {
      const isRemember = payload.isRemember;
      const studentInfo = state.info;
      if (isRemember) {
        return {
          ...initialState,
          info: {
            ...initialState.info,
            className: studentInfo.className,
            gradeName: studentInfo.gradeName,
            studentNum: studentInfo.studentNum,
            schoolCity: studentInfo.schoolCity,
            schoolType: studentInfo.schoolType,
            schoolId: studentInfo.schoolId,
          },
          feedback: state.feedback,
          studentIdDoingSurvey: state.studentIdDoingSurvey,
        };
      } else {
        return {
          ...initialState,
          info: {
            ...initialState.info,
            schoolCity: studentInfo.schoolCity,
            schoolType: studentInfo.schoolType,
            schoolId: studentInfo.schoolId,
          },
          feedback: state.feedback,
          studentIdDoingSurvey: state.studentIdDoingSurvey,
        };
      }
    },
    finishSurvey: (state: StudentState) => {
      state.info.availableSurvey = false;
    },
    setStepQuestion: (state: StudentState, { payload }: PayloadAction<number>) => {
      state.stepQuestion = payload;
    },
    setAllAnswered: (state: StudentState, { payload }: PayloadAction<boolean>) => {
      state.allAnswered = payload;
    },
  },
});

export const {
  resetStudent,
  resetAnswers,
  setCurrentNotice,
  setCurrentQuestion,
  setFeedback,
  setQuestions,
  setAnswer,
  setInfo,
  setAnswers,
  deleteStudent,
  finishSurvey,
  setStepQuestion,
  setAllAnswered,
  setStudentIdDoingSurvey,
} = studentConfigSlice.actions;

export default studentConfigSlice.reducer;

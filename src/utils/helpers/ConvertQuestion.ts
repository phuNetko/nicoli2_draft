export interface Questions {
  messages: string[];
  questions: string[][];
  answers: (string | number)[][];
}

export interface QuestionItems {
  messages: string[];
  questions: string[];
  answers: (string | number)[][];
}
export function createNewQuestion(originalQuestions: Questions[]): QuestionItems[] {
  const newQuestions: QuestionItems[] = [];

  originalQuestions.forEach((originalQuestion) => {
    originalQuestion.questions.forEach((question) => {
      const newQuestionItem: QuestionItems = {
        messages: originalQuestion.messages,
        questions: question,
        answers: originalQuestion.answers,
      };

      newQuestions.push(newQuestionItem);
    });
  });

  return newQuestions;
}

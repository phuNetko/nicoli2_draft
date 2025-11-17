export const convertAns = (answers: (number | '')[]): { [x: string]: number }[] => {
  const result = answers.map((answer, index) => {
    if (answer === '') {
      return { [`Q${index + 1}`]: -1 };
    }
    return { [`Q${index + 1}`]: answer };
  });

  return result;
};

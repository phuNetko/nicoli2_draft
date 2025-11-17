export const convertClassGradeNameToHiragana = (className: string, gradeName: string) => {
  const convertedGrade = gradeName.replace(/(\d)年/g, (match, year) => {
    return `${year}ねん`;
  });
  const convertedClass = className.replace(/(\d)組/g, (match, group) => {
    return `${group}くみ`;
  });
  return convertedGrade + convertedClass;
};

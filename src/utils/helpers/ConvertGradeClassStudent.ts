export const convertGradeClassStudent = (gradeName: string, className: string, studentNumber?: number) => {
  return studentNumber ? `${gradeName}年 ${className}組 ${studentNumber}番` : `${gradeName}年 ${className}組`;
};

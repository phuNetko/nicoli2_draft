export const checkIsStudent = () => {
  const isStudent =
    window.location.host.includes(import.meta.env.VITE_STUDENT_URL) ||
    window.location.host.includes(import.meta.env.VITE_APP_STUDENT_URL) ||
    window.location.host.includes(import.meta.env.VITE_STUDENT_URL_OLD);
  return isStudent;
};

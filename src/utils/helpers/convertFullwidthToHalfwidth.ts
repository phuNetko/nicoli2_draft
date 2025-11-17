export const convertFullwidthToHalfwidth = (input: string) => {
  return input.replace(/[！-～]/g, function (char) {
    return String.fromCharCode(char.charCodeAt(0) - 0xfee0);
  });
};

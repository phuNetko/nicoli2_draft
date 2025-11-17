export const getMunicipality = () => {
  const location = window.location;
  const municipality = location.hostname.split('.')[0];
  return municipality;
};

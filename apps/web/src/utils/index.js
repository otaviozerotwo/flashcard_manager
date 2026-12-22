const formatTwoDigits = (value) => {
  return String(value).padStart(2, '0');
};

export {
  formatTwoDigits,
}
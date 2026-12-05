export function validateRegistration(
  usernameInput,
  passwordInput,
  fullnameInput,
  sexInput,
  birthdateInput,
  weightInput,
  heightInput,
  activityLevelInput,
) {
  const today = new Date();
  const birthDate = new Date(birthdateInput);
  const weight = Number(weightInput);
  const height = Number(heightInput);
  const allowedActivityLevels = [
    'sedentary',
    'lightlyActive',
    'moderatelyActive',
    'veryActive',
    'extraActive',
  ];

  if (usernameInput.trim() === '') {
    return 'Please enter your username.';
  }

  if (usernameInput.includes(' ')) {
    return 'Username must not contain spaces.';
  }

  if (passwordInput.trim() === '') {
    return 'Password cannot be empty or contain only spaces.';
  }

  if (passwordInput.length < 8) {
    return 'Password must contain atleast 8 characters.';
  }

  if (fullnameInput.trim() === '') {
    return 'Please enter your full name.';
  }

  if (sexInput !== 'male' && sexInput !== 'female') {
    return "Please enter 'male' or 'female'.";
  }

  if (birthdateInput === '') {
    return 'Birthdate cannot be empty.';
  }

  if (Number.isNaN(birthDate.getTime())) {
    return 'Please enter a valid biirthdate.';
  }

  if (birthDate > today) {
    return 'Birthdate cannot be in future.';
  }

  if (weightInput === '') {
    return 'Weight input cannot be empty.';
  }

  if (!Number.isFinite(weight)) {
    return 'Weight input must be a number.';
  }

  if (weight <= 0) {
    return 'Weight must be greater than zero.';
  }

  if (heightInput === '') {
    return 'Height input cannot be empty';
  }

  if (!Number.isFinite(height)) {
    return 'Height input must be a number.';
  }

  if (height <= 0) {
    return 'Height must be greater than zero.';
  }

  if (!allowedActivityLevels.includes(activityLevelInput)) {
    return 'Activity value is invalid';
  }

  return null;
}

function validateRegistration(
  username,
  password,
  fullname,
  sex,
  birthdate,
  weight,
  height,
  activityLevel,
) {

  if(typeof username !== 'string'){
   return 'Username must be a string.';
    }  

  if (username.trim() === ''){
    return 'Please enter your username.';
  }

  if(username.includes(' ')){
    return 'Username must not contain spaces.';
  }

  if(typeof password !== 'string') {
    return 'Password must be a string';
  }

  
  if (password.trim() === '') {
    return 'Password cannot be empty or contain only spaces.';
  }

  if (password.length < 8) {
    return 'Password must contain atleast 8 characters.';
  }

  if (typeof fullname !== 'string') {
     return 'Fullname must be a string.';
  }

  if (fullname.trim() === '') {
    return 'Fullname cannot be empty or contain only spaces.';
  }

  if (sex !== 'male' && sex !== 'female') {
    return "Please enter 'male' or 'female'.";
  }

  if (typeof birthdate !== 'string') {
    return 'Birthdate must be a string.'
  }

  if (birthdate.trim() === '') {
    return 'Birthdate cannot be empty.';
  }

  const today = new Date();
  const birthDate = new Date(birthdate);

  if(Number.isNaN(birthDate.getTime())) {
    return 'Please enter a valid birthdate.';
  }

  if(birthDate.toISOString().slice(0, 10) !== birthdate) {
    return 'Please enter a valid birthdate'
  }


  if (birthDate > today ) {
    return 'Birthdate cannot be in future.';
  }

  if (typeof weight !== 'string' && typeof weight !== 'number') {
    return 'Weight must be a string or number.';
  }

  const numericWeight = Number(weight);

  if (!Number.isFinite(numericWeight)) {
    return 'Weight input must be a number';
  }

  if(numericWeight <= 0) {
    return 'Weight must be greater then zero.';
  }

  if (typeof height !== 'string' && typeof height !== 'number') {
    return 'Height must be a string or number.';
  }

  const numericHeight = Number(height);

  if (!Number.isFinite(numericHeight)) {
    return 'Height input must be a number';
  }

  if (numericHeight <= 0) {
    return 'Height must be greater then zero.'
  }

  const allowedActivityLevels = [
    'sedentary',
    'lightlyActive',
    'moderatelyActive',
    'veryActive',
    'extraActive',
  ];


 if (!allowedActivityLevels.includes(activityLevel)) {
  return 'Activity value is invalid';
 }

 return null;
 
  };

  



module.exports = validateRegistration;

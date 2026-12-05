import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { validateRegistration } from '../utils/validateRegistration';

function Register() {
  const { handleRegister, error } = useAuth();
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [fullnameInput, setFullnameInput] = useState('');
  const [sexInput, setSexInput] = useState('');
  const [birthdateInput, setBirthdateInput] = useState('');
  const [weightInput, setWeightInput] = useState('');
  const [heightInput, setHeightInput] = useState('');
  const [activityLevelInput, setActivityLevelInput] = useState('');
  const [formError, setFormError] = useState('');

  const submitRegister = (event) => {
    event.preventDefault();
    setFormError('');

    const validationError = validateRegistration(
      usernameInput,
      passwordInput,
      fullnameInput,
      sexInput,
      birthdateInput,
      weightInput,
      heightInput,
      activityLevelInput,
    );

    if (validationError){
      setFormError(validationError);
      return;
    };


    handleRegister(
      usernameInput,
      passwordInput,
      fullnameInput,
      sexInput,
      birthdateInput,
      weightInput,
      heightInput,
      activityLevelInput,
    );
  };


  return (
    <form onSubmit={submitRegister}>
      <input
        type="text"
        placeholder="Username"
        value={usernameInput}
        onChange={(event) => setUsernameInput(event.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={passwordInput}
        onChange={(event) => setPasswordInput(event.target.value)}
      />

      <input
        type="text"
        placeholder="Fullname"
        value={fullnameInput}
        onChange={(event) => setFullnameInput(event.target.value)}
      />

      <select
        value={sexInput}
        onChange={(event) => setSexInput(event.target.value)}
      >
        <option value="">Select sex</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>

      <input
        type="date"
        placeholder="Birthdate"
        value={birthdateInput}
        onChange={(event) => setBirthdateInput(event.target.value)}
      />

      <input
        type="number"
        placeholder="Weight"
        value={weightInput}
        onChange={(event) => setWeightInput(event.target.value)}
      />

      <input
        type="number"
        placeholder="Height"
        value={heightInput}
        onChange={(event) => setHeightInput(event.target.value)}
      />

      <select
        value={activityLevelInput}
        onChange={(event) => setActivityLevelInput(event.target.value)}
      >
        <option value="">Select activity level</option>
        <option value="sedentary">Sedentary</option>
        <option value="lightlyActive">Lightly Active</option>
        <option value="moderatelyActive">Moderately Active</option>
        <option value="veryActive">Very Active</option>
        <option value="extraActive">Extra Active</option>
      </select>
        
      

      <button type="submit">Register</button>
      {error && <p>{error}</p>}
      {formError && <p>{formError}</p>}
    </form>
  );
}

export default Register;

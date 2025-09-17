import React, { useState } from 'react';
import validator from 'validator';

function EmailValidator() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const validateEmail = () => {
    if (validator.isEmail(email)) {
      setMessage('✅ Valid Email');
    } else {
      setMessage('❌ Invalid Email');
    }
  };

  return (
    <div>
      <h2>Email Validator</h2>
      <input type="text" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)}/>
      <button onClick={validateEmail}>Check</button>
      <p>{message}</p>
    </div>
  );
}

export default EmailValidator;

//Summary:
// validator.isEmail() already knows the rules based on internet standards.

// You don’t need to define them unless you want to customize.

// It’s very reliable for checking real-world email addresses.

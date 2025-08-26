import React, { useState } from 'react';
import { TextField, Button } from '@mui/material';

function RegistrationForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!fullName || !email || !phone || !address) {
      alert('Please fill all required fields');
      return;
    }

    alert(
      `Successfully submitted:\nFull Name: ${fullName}\nEmail: ${email}\nPhone: ${phone}\nAddress: ${address}`
    );

    // Reset form fields
    setFullName('');
    setEmail('');
    setPhone('');
    setAddress('');
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setAddress('');
  };

  return (
    <div style={{ maxWidth: 500, margin: 'auto' }}>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          fullWidth
          margin="normal"
        />
        <TextField
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          fullWidth
          margin="normal"
        />
        <TextField
          label="Phone Number"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          fullWidth
          margin="normal"
        />
        <TextField
          label="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
          fullWidth
          margin="normal"
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
          <Button type="button" variant="outlined" color="secondary" onClick={handleReset}>
            Reset
          </Button>
          <Button type="submit" variant="contained" color="primary">
            Submit
          </Button>
        </div>
      </form>
    </div>
  );
}

export  default RegistrationForm;
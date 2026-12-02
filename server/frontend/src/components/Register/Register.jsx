import React from "react";

function Register() {
  return (
    <div className="container">
      <h1>Sign-up</h1>
      <form>
        <label>Username</label>
        <input type="text" name="userName" required />

        <label>First Name</label>
        <input type="text" name="firstName" required />

        <label>Last Name</label>
        <input type="text" name="lastName" required />

        <label>Email</label>
        <input type="email" name="email" required />

        <label>Password</label>
        <input type="password" name="password" required />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;

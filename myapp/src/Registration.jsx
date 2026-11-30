import react from 'react';
import './App.css'
const Registration=()=>{
  return(
  <div style={{ textAlign: 'left', padding: '20x'}}>
  <h1>Registration form</h1>
  <p><input type="text" name="username" placeholder="enter your name"/></p>
  <p><input type="password" name="pwd" placeholder="enter your password"/></p>
  <p><input type="text" name="add" placeholder="enter your address"/></p>
  <p><input type="mail" name="add" placeholder="enter your email"/> </p>
  <button type="submit">Register</button>
  
  </div>
  );
}
export default Registration
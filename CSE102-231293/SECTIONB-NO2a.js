
function checkPassword(password) {
  if (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password)
  ) {
    console.log("Password is strong.");
    return true;
  } else if (password.length < 8) {
    console.log(" weak pass. the password should be at least 8 characters.");
    return false;
  } else {
    console.log("password is not strong it should contain uppercase and lowercase letter and numbers.");
    return false;
  }
}
checkPassword("Password1");
checkPassword("pass");
checkPassword("password");
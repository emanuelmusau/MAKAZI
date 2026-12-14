// Validate email format
const validateEmail = (email) => {
  const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
  return emailRegex.test(email);
};

// Validate password strength
const validatePassword = (password) => {
  // At least 6 characters
  if (password.length < 6) {
    return {
      valid: false,
      message: "Password must be at least 6 characters",
    };
  }

  return {
    valid: true,
    message: "Password is strong",
  };
};

// Validate signup input
const validateSignupInput = (data) => {
  const errors = {};

  if (!data.fullname || data.fullname.trim().length === 0) {
    errors.fullname = "Full name is required";
  }

  if (!data.email || !validateEmail(data.email)) {
    errors.email = "Valid email is required";
  }

  if (!data.password) {
    errors.password = "Password is required";
  } else {
    const passwordValidation = validatePassword(data.password);
    if (!passwordValidation.valid) {
      errors.password = passwordValidation.message;
    }
  }

  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!data.role || !["landlord", "tenant"].includes(data.role)) {
    errors.role = "Invalid role selected";
  }

  if (
    data.role === "landlord" &&
    (!data.company || data.company.trim().length === 0)
  ) {
    errors.company = "Company name is required for landlords";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};

// Validate login input
const validateLoginInput = (data) => {
  const errors = {};

  if (!data.email || !validateEmail(data.email)) {
    errors.email = "Valid email is required";
  }

  if (!data.password) {
    errors.password = "Password is required";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};

module.exports = {
  validateEmail,
  validatePassword,
  validateSignupInput,
  validateLoginInput,
};

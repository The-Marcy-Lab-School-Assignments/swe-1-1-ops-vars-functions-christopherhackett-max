// Basic Variable & Expression Functions
const calculateArea = (width, height) => {
  return (width * height)
};

const isEven = (number) => {
  if (number % 2 === 0) {
    return (true)
  } else {
    return (false)
  }
};

const convertToFahrenheit = (celsius) => {
  return ((celsius * 9 / 5) + 32)
};

// String & Variable Functions
const createGreeting = (name) => {
  return (`Hello, ${name}!`)
};

const getInitials = (firstName, lastName) => {
  return firstName[0] + lastName[0]
};

const formatPrice = (price) => {
  return (`$${price}.00`)
};

// Function Logic Functions
const getLarger = (num1, num2) => {
  if (num1 > num2) {
    return (num1)
  } else {
    return (num2)
  }
};

const isValidAge = (age) => {
  if (age >= 0 && age <= 120) {
    return (true)
  } else {
    return (false)
  }
};

module.exports = {
  calculateArea,
  isEven,
  convertToFahrenheit,
  createGreeting,
  getInitials,
  formatPrice,
  getLarger,
  isValidAge,
};

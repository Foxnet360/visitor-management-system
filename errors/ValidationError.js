const CustomError = require('./CustomError');

class ValidationError extends CustomError {
  constructor(message = 'Validation failed') {
    super(message, 400);
  }
}

module.exports = ValidationError;
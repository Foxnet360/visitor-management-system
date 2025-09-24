const CustomError = require('./CustomError');

class ConflictError extends CustomError {
  constructor(message = 'Conflict with existing resource') {
    super(message, 409);
  }
}

module.exports = ConflictError;
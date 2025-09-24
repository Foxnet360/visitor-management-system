const Joi = require('joi');
const { ValidationError } = require('../errors');

// Middleware to validate request body
const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      const message = error.details.map(detail => detail.message).join(', ');
      return next(new ValidationError(message));
    }
    next();
  };
};

// Validation schemas
const schemas = {
  createVisitor: Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    phone: Joi.string().allow(''),
    company: Joi.string().allow('')
  }),

  updateVisitor: Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    phone: Joi.string().allow(''),
    company: Joi.string().allow('')
  }),

  checkIn: Joi.object({
    visitor_id: Joi.number().integer().required(),
    purpose: Joi.string().allow('')
  }),

  checkOut: Joi.object({
    // No body required for check-out
  }),

  visitReport: Joi.object({
    start_date: Joi.string().required(),
    end_date: Joi.string().required()
  })
};

module.exports = { validate, schemas };
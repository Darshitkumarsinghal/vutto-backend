import { body } from 'express-validator';

export const bikeCreateValidator = [
  body('brand').notEmpty().withMessage('Brand required'),
  body('model').notEmpty().withMessage('Model required'),
  body('year').isInt({ min: 1980, max: new Date().getFullYear() }).withMessage('Year invalid'),
  body('price').isFloat({ min: 0 }).withMessage('Price invalid'),
  body('kilometers_driven').isInt({ min: 0 }).withMessage('Kilometers invalid'),
  body('location').notEmpty().withMessage('Location required'),
  body('imageUrl').optional().isURL().withMessage('imageUrl must be a URL'),
];

export const bikeUpdateValidator = [
  body('brand').optional().notEmpty(),
  body('model').optional().notEmpty(),
  body('year').optional().isInt({ min: 1980, max: new Date().getFullYear() }),
  body('price').optional().isFloat({ min: 0 }),
  body('kilometers_driven').optional().isInt({ min: 0 }),
  body('location').optional().notEmpty(),
  body('imageUrl').optional().isURL(),
];
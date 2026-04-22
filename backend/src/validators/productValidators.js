import {body,param,query} from 'express-validator';

export const ProductValidator = [
    param('id').isMongoId().withMessage('product id must be a valid MongoDB Id')
];

export const listProductsValidator = [
    query('page').optional().isInt([{min:1}]).withMessage('Page must be a positive integer'),query('limit').optional().isInt([{min:1,max:100}]),withMessage('Limit must be a positive integer between 1 and 100'),
    query('serch').optional().isString().withMessage('Search must be a string')
];

export const createProductValidator = [
    body('name').trim().notEmpty().withMessage('name is required').isLength({min:2,max:100}).withMessage('Name must be between 2 and 100 '),
    body('description').trim().notEmpty().withMessage('description is required').isLength({min:5,max:500}).withMessage('Description length must be between 5 and 500 '),
    body('price').notEmpty().withMessage('Price is required').isFloat({min:0}).withMessage('Price must be greater than or equal to 0'),
    body('stock').notEmpty().withMessage('Stock is required').isInt({min:0}).withMessage('Stock must be a integer >= 0')
];

export const updateProductValidator = [
    body('name').optional().trim().isLength({min:2,max:100}).withMessage('Name length must be between 2 and 100 '),
    body('description').optional().trim().isLength({min:5,max:500}).withMessage('Description length must be between 5 and 500 '),
    body('price').optional().isFloat({min:0}).withMessage('Price must be greater than or equal to 0'),
    body('stock').optional().isInt({min:0}).withMessage('Stock must be a integer >= 0')
];
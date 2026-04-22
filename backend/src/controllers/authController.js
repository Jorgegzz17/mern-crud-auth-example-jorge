import jwt from 'jsonwebtoken';

import User from '../models/User.js';
import asyncHandler from '../utils/asyncHandler.js'
import AppError from '../utils/appError.js'
import {HTTP_STATUS} from '../utils/httpCodes.js';

const singToken = (user) => 
    jwt.sign({
        userId: user._id,
        email: user.email
    },
    process.env.JWT_SECRET,
    {expiresIn: process.env.JWT_EXPIRES_IN || '1d'}
);

export const register = asyncHandler(async (req, res, next) => {
    const {name, email, password} = req.body;

    const existingUser = await User.findOne({email});
    if(existingUser){
        return next(new AppError('email already exists', HTTP_STATUS.BAD_REQUEST));
    }

    const user = await User.create({name, email, password});
    const token = singToken(user);

    return res.status(HTTP_STATUS.CREATED).json({
        success: true,
        mesagge: 'User registered successfully',
        data:{
            user,
            token
        }
    });





})
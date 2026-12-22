import { NextFunction , Request ,Response } from "express";
import {v4 as uuidV4} from "uuid";
import { asyncLocalStorage } from "../utils/helpers/request.helper";


export const attachCorrelationMiddleware = (req : Request , res : Response , next : NextFunction) => {

// Generate a unique correlation id
    const correlationId = uuidV4();


// You can also attach to the headers
    req.headers['x-correlation-id'] = correlationId;



// call the next middleware or route handler
asyncLocalStorage.run( { correlationId: correlationId } , () => {
    next();
});



}
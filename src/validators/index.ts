import { NextFunction , Request , Response } from "express";
import { ZodObject } from "zod";
import logger from "../config/logger.config";

export const validateRequestBody = (schema : ZodObject) => {
    return async(req : Request , res : Response , next : NextFunction) => {

        try {

            logger.info("Validating request body");


            await schema.parseAsync(req.body);
            logger.info("Request body is valid" );
            next();
        } catch (error) {
            
            logger.error("Request body is invalid" )
            
             res.status(400).json({
                message : "Invalid Request body",
                success : false,
                error : error
            })
        }

    }

}

export const validateQueryParams = (schema: ZodObject) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {

            logger.info("Validating query params");

            await schema.parseAsync(req.query);
            logger.info("Query params are valid");
            next();

        } catch (error) {
            logger.error("Request query params invalid")

          res.status(400).json({
                message: "Invalid query params",
                success: false,
                error: error
            });
            
        }
    }
}
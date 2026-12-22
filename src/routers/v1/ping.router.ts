import express from 'express';
import { pingHandler } from '../../controllers/pingcontroller';

const pingRouter = express.Router();

pingRouter.get('/' , pingHandler);

export default pingRouter;
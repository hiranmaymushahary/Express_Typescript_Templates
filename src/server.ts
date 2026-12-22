import express from 'express';
import { serverConfig } from './config';
import v1Router from './routers/v1/index.router';
import v2Router from './routers/v2/index.router';
import { genericErrorHandler } from './middlewares/error.middleware';
import logger from './config/logger.config';
import { attachCorrelationMiddleware } from './middlewares/coorelation.middleware';

const app = express();


app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({extended : true}));


app.use(attachCorrelationMiddleware);
app.use('/api/v1' , v1Router); // Registering all the routers and the corresponding
app.use('/api/v2' ,v2Router);



app.use(genericErrorHandler);

app.listen(serverConfig.PORT , () => {
    console.log(`Server is running on the http://localhost:${serverConfig.PORT}`); 
    logger.info(`Press control + c to stop the server`)
})

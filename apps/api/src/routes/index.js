import { Router } from 'express';
import healthCheck from './health-check.js';
import imageResizeRouter from './imageResize.js';
import examSpecsRouter from './examSpecs.js';
import subscribeRouter from './subscribe.js';
import subscriptionsRouter from './subscriptions.js';

const router = Router();

export default () => {
    router.get('/health', healthCheck);
    router.use('/image-resize', imageResizeRouter);
    router.use('/exam-specs', examSpecsRouter);
    router.use('/subscribe', subscribeRouter);
    router.use('/user-subscriptions', subscriptionsRouter);

    return router;
};
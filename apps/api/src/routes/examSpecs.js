import express from 'express';
import pb from '../utils/pocketbaseClient.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const examConfigs = await pb.collection('examConfigurations').getFullList();
  res.json(examConfigs);
});

export default router;
import express from 'express';
import pb from '../utils/pocketbaseClient.js';

const router = express.Router();

router.get('/:userId', async (req, res) => {
  const { userId } = req.params;

  const subscriptions = await pb.collection('subscriptions').getFullList({
    filter: `userId = "${userId}" && status = "active"`,
  });

  if (subscriptions.length === 0) {
    return res.json({ isActive: false });
  }

  const subscription = subscriptions[0];

  res.json({
    subscriptionId: subscription.id,
    tier: subscription.tier,
    startDate: subscription.startDate,
    endDate: subscription.endDate,
    status: subscription.status,
    isActive: true,
  });
});

export default router;
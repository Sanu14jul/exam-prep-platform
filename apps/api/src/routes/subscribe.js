import express from 'express';
import pb from '../utils/pocketbaseClient.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const { userId, tier, paymentId } = req.body;

  if (!userId || !tier) {
    return res.status(400).json({ error: 'userId and tier are required' });
  }

  const today = new Date();
  const endDate = new Date(today);
  endDate.setDate(endDate.getDate() + 30);

  // Create subscription record
  const subscription = await pb.collection('subscriptions').create({
    userId,
    tier,
    startDate: today.toISOString(),
    endDate: endDate.toISOString(),
    status: 'active',
  });

  // Create payment record if paymentId is provided
  if (paymentId) {
    await pb.collection('payments').create({
      subscriptionId: subscription.id,
      paymentId,
      userId,
      amount: 0,
      status: 'completed',
    });
  }

  res.json({
    success: true,
    subscriptionId: subscription.id,
    message: 'Subscription activated',
  });
});

export default router;
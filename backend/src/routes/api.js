import { Router } from 'express';
import { requireConsent } from '../middleware/auth.js';
import {
  fetchDocuments,
  fetchInsuranceDetails,
  preauthorize,
  sendOtp,
  verifyOtp,
  verifyUiid
} from '../services/mockServices.js';

const router = Router();

router.post('/verify-uiid', async (req, res) => {
  const { uiid } = req.body;
  if (!uiid) return res.status(400).json({ message: 'uiid is required' });

  const result = await verifyUiid(uiid);
  return res.json(result);
});

router.get('/insurance/:uiid', async (req, res) => {
  const data = await fetchInsuranceDetails(req.params.uiid);
  if (!data) return res.status(404).json({ message: 'User not found' });
  return res.json(data);
});

router.post('/send-otp', async (req, res) => {
  const { mobile } = req.body;
  if (!mobile) return res.status(400).json({ message: 'mobile is required' });

  const response = await sendOtp(mobile);
  return res.json(response);
});

router.post('/verify-otp', async (req, res) => {
  const { mobile, otp } = req.body;
  if (!mobile || !otp) {
    return res.status(400).json({ message: 'mobile and otp are required' });
  }

  const response = await verifyOtp({ mobile, otp });
  if (!response.consent) {
    return res.status(401).json(response);
  }

  return res.json(response);
});

router.post('/preauth', requireConsent, async (req, res) => {
  const { uiid, hospital } = req.body;
  if (!uiid || !hospital) {
    return res.status(400).json({ message: 'uiid and hospital are required' });
  }

  const response = await preauthorize({ uiid, hospital });
  return res.json(response);
});

router.get('/documents/:uiid', requireConsent, async (req, res) => {
  const response = await fetchDocuments(req.params.uiid);
  return res.json(response);
});

export default router;

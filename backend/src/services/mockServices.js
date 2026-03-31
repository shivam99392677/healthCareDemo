import jwt from 'jsonwebtoken';
import { documents, insurances, users } from '../data/mockDb.js';

const otpStore = new Map();
const JWT_SECRET = process.env.JWT_SECRET || 'uiid-demo-secret';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const randomDelay = () => Math.floor(Math.random() * 1000) + 1000;

export const findUserByUiidOrMobile = (identifier) =>
  users.find((u) => u.uiid === identifier || u.mobile === identifier);

export const verifyUiid = async (identifier) => {
  await wait(randomDelay());
  const user = findUserByUiidOrMobile(identifier);

  if (!user) return { valid: false };

  return {
    valid: true,
    uiid: user.uiid,
    name: user.name,
    mobile: user.mobile,
    linked_insurers: user.linked_insurances.map((entry) => entry.provider)
  };
};

const fetchPolicyById = async (policyId) => {
  await wait(randomDelay());
  return insurances.find((policy) => policy.policy_id === policyId);
};

export const fetchInsuranceDetails = async (uiid) => {
  const user = users.find((u) => u.uiid === uiid);
  if (!user) return null;

  const policies = await Promise.all(
    user.linked_insurances.map(async ({ provider, policy_id }) => {
      const policy = await fetchPolicyById(policy_id);
      return {
        provider,
        policy_id,
        coverage: policy?.coverage ?? 0,
        valid: policy?.valid ?? false,
        hospital_network: policy?.hospital_network ?? []
      };
    })
  );

  return { uiid: user.uiid, name: user.name, policies };
};

export const sendOtp = async (mobile) => {
  await wait(randomDelay());
  const otp = '123456';
  otpStore.set(mobile, otp);
  return { sent: true, otp: '123456' };
};

export const verifyOtp = async ({ mobile, otp }) => {
  await wait(randomDelay());
  const storedOtp = otpStore.get(mobile);
  if (!storedOtp || storedOtp !== otp) {
    return { consent: false };
  }

  const token = jwt.sign({ mobile, consent: true }, JWT_SECRET, { expiresIn: '30m' });
  otpStore.delete(mobile);
  return { consent: true, token };
};

export const preauthorize = async ({ uiid, hospital }) => {
  await wait(randomDelay());
  const insuranceData = await fetchInsuranceDetails(uiid);
  if (!insuranceData) return { approved: false, amount: 0 };

  const validPolicies = insuranceData.policies.filter((p) => p.valid);
  const inNetwork = validPolicies.find((p) => p.hospital_network.includes(hospital));

  if (!inNetwork) return { approved: false, amount: 0 };

  const randomFactor = 0.5 + Math.random() * 0.5;
  const amount = Math.floor(inNetwork.coverage * randomFactor);

  return {
    approved: true,
    amount,
    provider: inNetwork.provider,
    policy_id: inNetwork.policy_id
  };
};

export const fetchDocuments = async (uiid) => {
  await wait(randomDelay());
  return documents.find((doc) => doc.uiid === uiid) || { uiid, documents: [] };
};

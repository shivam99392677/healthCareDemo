export const users = [
  {
    uiid: 'UI123456',
    name: 'Shivam Kumar',
    mobile: '9876543210',
    linked_insurances: [
      { provider: 'govt', policy_id: 'GOV123' },
      { provider: 'private', policy_id: 'PVT456' }
    ]
  },
  {
    uiid: 'UI654321',
    name: 'Ananya Singh',
    mobile: '9990012345',
    linked_insurances: [{ provider: 'govt', policy_id: 'GOV789' }]
  }
];

export const insurances = [
  {
    policy_id: 'GOV123',
    provider: 'govt',
    valid: true,
    coverage: 500000,
    hospital_network: ['ABC Hospital', 'City Care']
  },
  {
    policy_id: 'PVT456',
    provider: 'private',
    valid: true,
    coverage: 300000,
    hospital_network: ['ABC Hospital', 'Metro Health']
  },
  {
    policy_id: 'GOV789',
    provider: 'govt',
    valid: true,
    coverage: 200000,
    hospital_network: ['City Care']
  }
];

export const documents = [
  {
    uiid: 'UI123456',
    documents: ['aadhaar.pdf', 'insurance_policy.pdf']
  },
  {
    uiid: 'UI654321',
    documents: ['aadhaar.pdf']
  }
];

const API = 'http://localhost:4000/api';

const state = {
  profile: null,
  insurance: null,
  token: ''
};

const el = {
  identifier: document.getElementById('identifier'),
  lookupError: document.getElementById('lookup-error'),
  dashboard: document.getElementById('dashboard'),
  otpCard: document.getElementById('otp-card'),
  resultCard: document.getElementById('result-card'),
  patientName: document.getElementById('patient-name'),
  patientUiid: document.getElementById('patient-uiid'),
  policyList: document.getElementById('policy-list'),
  dashboardMsg: document.getElementById('dashboard-msg'),
  otpInput: document.getElementById('otp-input'),
  otpError: document.getElementById('otp-error'),
  preauthBtn: document.getElementById('preauth-btn'),
  preauthStatus: document.getElementById('preauth-status'),
  preauthAmount: document.getElementById('preauth-amount'),
  preauthProvider: document.getElementById('preauth-provider')
};

async function request(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

function showError(node, message) {
  node.textContent = message;
  node.classList.remove('hidden');
}

function clearError(node) {
  node.textContent = '';
  node.classList.add('hidden');
}

function renderPolicies(policies = []) {
  el.policyList.innerHTML = '';
  policies.forEach((p) => {
    const item = document.createElement('div');
    item.className = 'policy';
    item.innerHTML = `
      <p><strong>${p.provider.toUpperCase()}</strong> • ${p.policy_id}</p>
      <p>Coverage: ₹${Number(p.coverage || 0).toLocaleString('en-IN')}</p>
      <p>Status: ${p.valid ? 'Active' : 'Inactive'}</p>
    `;
    el.policyList.appendChild(item);
  });
}

async function verifyIdentifier() {
  clearError(el.lookupError);
  clearError(el.otpError);
  const value = el.identifier.value.trim();
  if (!value) {
    showError(el.lookupError, 'Please enter UIID or mobile number.');
    return;
  }

  try {
    const verify = await request('/verify-uiid', {
      method: 'POST',
      body: JSON.stringify({ uiid: value })
    });

    if (!verify.valid) {
      showError(el.lookupError, 'No patient found for this UIID/mobile.');
      return;
    }

    state.profile = verify;
    const insurance = await request(`/insurance/${verify.uiid}`);
    state.insurance = insurance;

    el.patientName.textContent = verify.name;
    el.patientUiid.textContent = verify.uiid;
    renderPolicies(insurance.policies);
    el.dashboard.classList.remove('hidden');
    el.resultCard.classList.add('hidden');
    el.otpCard.classList.add('hidden');
    el.dashboardMsg.classList.add('hidden');
    state.token = '';
    el.preauthBtn.disabled = true;
  } catch (err) {
    showError(el.lookupError, err.message);
  }
}

async function sendOtp() {
  clearError(el.otpError);
  if (!state.profile) {
    showError(el.lookupError, 'Verify a patient first.');
    return;
  }

  try {
    await request('/send-otp', {
      method: 'POST',
      body: JSON.stringify({ mobile: state.profile.mobile })
    });
    el.otpCard.classList.remove('hidden');
  } catch (err) {
    showError(el.otpError, err.message);
  }
}

async function verifyOtp() {
  clearError(el.otpError);
  try {
    const data = await request('/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ mobile: state.profile.mobile, otp: el.otpInput.value.trim() })
    });

    state.token = data.token;
    el.preauthBtn.disabled = false;
    el.dashboardMsg.textContent = 'Consent granted. You can run preauthorization now.';
    el.dashboardMsg.classList.remove('hidden');
  } catch (err) {
    showError(el.otpError, err.message);
  }
}

async function runPreauth() {
  try {
    const data = await request('/preauth', {
      method: 'POST',
      headers: { Authorization: `Bearer ${state.token}` },
      body: JSON.stringify({ uiid: state.profile.uiid, hospital: 'ABC Hospital' })
    });

    el.preauthStatus.textContent = data.approved ? '✅ Approved' : '❌ Rejected';
    el.preauthAmount.textContent = Number(data.amount || 0).toLocaleString('en-IN');
    el.preauthProvider.textContent = data.provider || '-';
    el.resultCard.classList.remove('hidden');
  } catch (err) {
    showError(el.lookupError, err.message);
  }
}

document.getElementById('verify-btn').addEventListener('click', verifyIdentifier);
document.getElementById('send-otp-btn').addEventListener('click', sendOtp);
document.getElementById('otp-verify-btn').addEventListener('click', verifyOtp);
document.getElementById('preauth-btn').addEventListener('click', runPreauth);

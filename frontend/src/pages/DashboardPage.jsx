import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ConsentModal from '../components/ConsentModal';
import { getInsurance, preauth, sendOtp, verifyOtp } from '../services/api';

export default function DashboardPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const profile = state?.profile;
  const [insurance, setInsurance] = useState(null);
  const [loading, setLoading] = useState(true);
  const [otpLoading, setOtpLoading] = useState(false);
  const [showConsent, setShowConsent] = useState(false);
  const [token, setToken] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!profile?.uiid) {
      navigate('/');
      return;
    }

    const load = async () => {
      try {
        setLoading(true);
        const data = await getInsurance(profile.uiid);
        setInsurance(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [navigate, profile]);

  const requestConsent = async () => {
    try {
      await sendOtp(profile.mobile);
      setShowConsent(true);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleOtpSubmit = async (otp) => {
    setOtpLoading(true);
    try {
      const result = await verifyOtp(profile.mobile, otp);
      setToken(result.token);
      setShowConsent(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setOtpLoading(false);
    }
  };

  const runPreauth = async () => {
    try {
      const result = await preauth({ uiid: profile.uiid, hospital: 'ABC Hospital' }, token);
      navigate('/result', {
        state: {
          result,
          profile,
          insurance
        }
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="stack">
      <div className="card neon">
        <h2>Patient Dashboard</h2>
        <p><strong>Name:</strong> {profile?.name}</p>
        <p><strong>UIID:</strong> {profile?.uiid}</p>
      </div>

      <div className="card neon">
        <h3>Insurance Policies</h3>
        {loading && <p>Fetching insurance details...</p>}
        {!loading && insurance?.policies?.map((p) => (
          <div className="policy" key={p.policy_id}>
            <p>{p.provider.toUpperCase()} • {p.policy_id}</p>
            <p>Coverage: ₹{p.coverage.toLocaleString()}</p>
            <p>Status: {p.valid ? 'Active' : 'Inactive'}</p>
          </div>
        ))}
      </div>

      <div className="row gap">
        <button onClick={requestConsent}>Request OTP Consent</button>
        <button onClick={runPreauth} disabled={!token}>Run Preauthorization</button>
      </div>

      {token && <p className="success">Consent granted. Ready for preauthorization.</p>}
      {error && <p className="error">{error}</p>}

      {showConsent && (
        <ConsentModal
          onClose={() => setShowConsent(false)}
          onSubmit={handleOtpSubmit}
          loading={otpLoading}
        />
      )}
    </section>
  );
}

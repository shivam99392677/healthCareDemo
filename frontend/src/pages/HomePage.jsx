import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { verifyUIID } from '../services/api';

export default function HomePage() {
  const [value, setValue] = useState('UI123456');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const onVerify = async () => {
    setError('');
    setLoading(true);
    try {
      const result = await verifyUIID(value.trim());
      if (!result.valid) throw new Error('UIID or mobile not found');

      navigate('/dashboard', {
        state: {
          profile: result
        }
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card neon">
      <h2>Emergency Admission Lookup</h2>
      <p>Enter UIID or registered mobile number to begin verification.</p>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="UI123456 or mobile"
      />
      <button onClick={onVerify} disabled={loading}>
        {loading ? 'Verifying...' : 'Verify'}
      </button>
      {error && <p className="error">{error}</p>}
    </section>
  );
}

import { useLocation, useNavigate } from 'react-router-dom';

export default function ResultPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state?.result) {
    return (
      <section className="card neon">
        <p>No preauthorization result available.</p>
        <button onClick={() => navigate('/')}>Back to Home</button>
      </section>
    );
  }

  const { result, profile } = state;

  return (
    <section className="card neon">
      <h2>Preauthorization Result</h2>
      <p><strong>Patient:</strong> {profile.name}</p>
      <p><strong>Status:</strong> {result.approved ? '✅ Approved' : '❌ Rejected'}</p>
      <p><strong>Amount:</strong> ₹{result.amount?.toLocaleString() || 0}</p>
      {result.provider && <p><strong>Provider:</strong> {result.provider}</p>}
      <button onClick={() => navigate('/')}>New Verification</button>
    </section>
  );
}

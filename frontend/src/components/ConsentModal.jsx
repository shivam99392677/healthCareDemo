import { useState } from 'react';

export default function ConsentModal({ onSubmit, onClose, loading }) {
  const [otp, setOtp] = useState('123456');

  return (
    <div className="modal-overlay">
      <div className="card neon modal">
        <h3>Patient Consent Required</h3>
        <p>Enter OTP shared with patient mobile. (Demo OTP: 123456)</p>
        <input
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter OTP"
          maxLength={6}
        />
        <div className="row gap">
          <button onClick={() => onSubmit(otp)} disabled={loading}>
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
          <button className="ghost" onClick={onClose} disabled={loading}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

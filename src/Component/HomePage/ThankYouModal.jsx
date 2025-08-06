import './ThankYouModal.css'

const ThankYouModal = ({ 
  onClose, 
  selectedDoctor, 
  selectedDate, 
  selectedTime, 
  selectedCommunicationMode 
}) => (
  <div className="modal-overlay">
    <div className="thank-you-modal-content">
      <div className="thank-you-header">
        <div className="success-icon">✓</div>
        <h2 className="thank-you-title">Thank You!</h2>
        <p className="thank-you-message">Your appointment has been confirmed successfully.</p>
      </div>
      <div className="thank-you-details">
        <div className="detail-item">
          <span className="detail-label">Doctor:</span>
          <span className="detail-value">{selectedDoctor?.name}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Date:</span>
          <span className="detail-value">{selectedDate.day}, {selectedDate.date}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Time:</span>
          <span className="detail-value">{selectedTime}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Mode:</span>
          <span className="detail-value">{selectedCommunicationMode || 'Not selected'}</span>
        </div>
      </div>
      <button className="thank-you-button" onClick={onClose}>
        Done
      </button>
    </div>
  </div>
)

export default ThankYouModal
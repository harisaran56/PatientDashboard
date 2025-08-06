import { useState } from "react"
import { ChevronLeft, Home, Calendar, Heart, User } from "lucide-react"
import './PatientDescriptionModal.css'

const PatientDescriptionModal = ({ onClose }) => {
  const [comment, setComment] = useState('');
  const [attachment, setAttachment] = useState(null);

  const handleFileChange = (event) => {
    if (event.target.files && event.target.files[0]) {
      setAttachment(event.target.files[0]);
    }
  };

  const handleProceed = () => {
    // Logic to handle proceeding to the next step
    console.log('Problem Description:', comment);
    console.log('Attachment:', attachment);
    onClose(); // Close the modal after proceeding
    // Navigate to booking page
    window.dispatchEvent(new CustomEvent('navigateToBooking'));
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        {/* Status Bar - Replicated for consistency with original design */}
        <div className="status-bar-modal">
          <span className="time-modal">9:41</span>
          <div className="signal-icons-modal">
            <span className="signal-icon-modal" />
            <span className="wifi-icon-modal" />
            <span className="battery-icon-modal" />
          </div>
        </div>

        {/* Header */}
        <header className="header-modal">
          <ChevronLeft className="back-icon-modal" onClick={onClose} />
          <h1 className="header-title-modal">Patient Description</h1>
        </header>

        <div className="modal-body">
          <div className="description-section">
            <h2 className="description-title">Briefly describe the problem</h2>
            <textarea
              className="comment-textarea"
              placeholder="Leave a comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </div>

          <div className="attachment-section">
            <label htmlFor="file-upload" className="attach-link">
              Attach reports & prescription
            </label>
            <input
              id="file-upload"
              type="file"
              accept=".jpg,.png,.pdf"
              onChange={handleFileChange}
              className="file-input"
            />
            <p className="attachment-info">JPG,PNG,PDF(Max attachment 1)</p>
            {attachment && (
              <p className="attached-file-name">Attached: {attachment.name}</p>
            )}
          </div>

          <button className="proceed-button" onClick={handleProceed}>
            PROCEED NEXT
          </button>
        </div>

        {/* Bottom Navigation Bar */}
        <nav className="bottom-nav-modal">
          <div className="nav-item-modal active">
            <Home className="nav-icon-modal" />
          </div>
          <div className="nav-item-modal">
            <Calendar className="nav-icon-modal" />
          </div>
          <div className="nav-item-modal">
            <Heart className="nav-icon-modal" />
          </div>
          <div className="nav-item-modal">
            <User className="nav-icon-modal" />
          </div>
        </nav>
      </div>
    </div>
  )
}

export default PatientDescriptionModal
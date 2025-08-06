import { ChevronLeft } from "lucide-react"
import './BookingPage.css'

const MyBookingView = ({ 
  selectedDoctor, 
  selectedDate, 
  selectedTime, 
  selectedCommunicationMode, 
  handleBackClick, 
  handleConfirmAndPay, 
  showThankYouModal, 
  ThankYouModal, 
  handleCloseThankYouModal 
}) => {
  if (!selectedDoctor) return null

  return (
    <div className="my-booking-container">
      {/* Status Bar */}
      <div className="status-bar-booking">
        <span className="time-booking">9:41</span>
        <div className="signal-icons-booking">
          <span className="signal-icon-booking" />
          <span className="wifi-icon-booking" />
          <span className="battery-icon-booking" />
        </div>
      </div>

      {/* Header */}
      <header className="header-booking">
        <ChevronLeft className="back-icon-booking" onClick={handleBackClick} />
        <h1 className="header-title-booking">My Booking</h1>
      </header>

      {/* Doctor Profile Section */}
      <section className="doctor-profile-booking-section">
        <div className="doctor-image-circle-container">
          <img
            src={selectedDoctor.image}
            alt={selectedDoctor.name}
            className="doctor-image-booking"
          />
        </div>
        <div className="doctor-info-booking-card">
          <h2 className="doctor-name-booking">{selectedDoctor.name}</h2>
          <p className="doctor-specialty-booking">{selectedDoctor.specialty}</p>
          <p className="doctor-hospital-booking">Metro Hospital</p>

          <div className="appointment-details-booking">
            <div className="detail-row">
              <span className="detail-label">Appointment :</span>
              <span className="detail-value">{selectedDate.day}, {selectedTime}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Date :</span>
              <span className="detail-value">{selectedDate.date}-05-2024</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Communication :</span>
              <span className="detail-value">{selectedCommunicationMode || 'Video call'}</span>
            </div>
          </div>

          <div className="fee-section">
            <span className="fee-icon">💰</span>
            <span className="fee-text">Fee : {selectedDoctor.fee}</span>
          </div>
        </div>
      </section>

      {/* Confirm & Pay Button */}
      <button className="confirm-pay-button" onClick={handleConfirmAndPay}>
        Confirm & Pay
      </button>

      {/* Thank You Modal */}
      {showThankYouModal && (
        <ThankYouModal onClose={handleCloseThankYouModal} />
      )}
    </div>
  )
}

export default MyBookingView
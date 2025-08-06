import { ChevronLeft, Heart, Video, Phone, MessageSquare } from "lucide-react"
import './AppointmentView.css'

const AppointmentView = ({ 
  selectedDoctor, 
  isLiked, 
  setIsLiked, 
  selectedCommunicationMode, 
  selectedDate, 
  selectedTime, 
  dates, 
  times, 
  handleBackClick, 
  handleCommunicationModeClick, 
  handleDateClick, 
  handleTimeClick, 
  handleConfirmClick, 
  showPatientDescriptionModal, 
  PatientDescriptionModal, 
  handleClosePatientDescriptionModal 
}) => {
  if (!selectedDoctor) return null

  const handleHeartClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const newLikedState = !isLiked
    setIsLiked(newLikedState)
    console.log(`Doctor ${selectedDoctor?.name} ${newLikedState ? 'added to favorites' : 'removed from favorites'}`)
    
    // Optional: Show a toast or feedback to user
    if (newLikedState) {
      console.log(`❤️ ${selectedDoctor?.name} added to your favorites!`)
    } else {
      console.log(`💔 ${selectedDoctor?.name} removed from favorites`)
    }
  }

  return (
    <div className="app-container">
      {/* Status Bar */}
      <div className="status-bar">
        <span className="time">9:41</span>
        <div className="signal-icons">
          <span className="signal-icon" />
          <span className="wifi-icon" />
          <span className="battery-icon" />
        </div>
      </div>

      {/* Header */}
      <header className="header">
        <button className="back-btn" onClick={handleBackClick}>
          <ChevronLeft className="back-icon" size={20} />
        </button>
        <h1 className="appointment-title">Appointment</h1>
      </header>

      {/* Doctor Profile Section */}
      <section className="doctor-profile-section">
        <div className="doctor-image-container">
          <img
            src={selectedDoctor.image}
            alt={selectedDoctor.name}
            width={300}
            height={250}
            className="doctor-image"
          />
          <Heart
            className={`heart-icon ${isLiked ? 'liked' : ''}`}
            onClick={handleHeartClick}
            fill={isLiked ? '#FF0000' : 'white'}
            stroke={isLiked ? '#FF0000' : 'white'}
          />
        </div>
        <div className="doctor-info-card">
          <h1 className="doctor-name">{selectedDoctor.name}</h1>
          <p className="doctor-specialty">{selectedDoctor.specialty}</p>
          <p className="doctor-hospital">Metro Hospital</p>
        </div>
      </section>

      {/* Appointment Details Section */}
      <section className="appointment-details-section">
        <h2 className="section-title">Appointment</h2>
        <div className="date-picker">
          {dates.map((item, index) => (
            <div
              key={index}
              className={`date-item ${
                selectedDate?.date === item.date ? 'selected-date' : ''
              }`}
              onClick={() => handleDateClick(item.day, item.date)}
            >
              <span className="day">{item.day}</span>
              <span className="date">{item.date}</span>
            </div>
          ))}
        </div>

        <h2 className="section-title">Available Time</h2>
        <div className="time-slots">
          {times.map((time, index) => (
            <button
              key={index}
              className={`time-slot ${
                selectedTime === time ? 'selected-time' : ''
              }`}
              onClick={() => handleTimeClick(time)}
            >
              {time}
            </button>
          ))}
        </div>

        <div className="action-buttons">
          <button
            className={`action-button ${
              selectedCommunicationMode === 'video'
                ? 'primary-action'
                : 'secondary-action'
            }`}
            onClick={() => handleCommunicationModeClick('video')}
          >
            <Video className="action-icon" />
          </button>
          <button
            className={`action-button ${
              selectedCommunicationMode === 'phone'
                ? 'primary-action'
                : 'secondary-action'
            }`}
            onClick={() => handleCommunicationModeClick('phone')}
          >
            <Phone className="action-icon" />
          </button>
          <button
            className={`action-button ${
              selectedCommunicationMode === 'message'
                ? 'primary-action'
                : 'secondary-action'
            }`}
            onClick={() => handleCommunicationModeClick('message')}
          >
            <MessageSquare className="action-icon" />
          </button>
        </div>

        <button className="confirm-button" onClick={handleConfirmClick}>
          Confirm
        </button>
      </section>

      {/* Updated Patient Description Modal */}
      {showPatientDescriptionModal && (
        <PatientDescriptionModal onClose={handleClosePatientDescriptionModal} />
      )}
    </div>
  )
}

export default AppointmentView
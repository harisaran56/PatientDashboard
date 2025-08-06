import { useState } from "react"
import {
  ChevronLeft,
  Heart,
  User,
  Edit,
  Star,
  MessageCircle,
  Home,
  Calendar,
  Video,
  Phone,
  MessageSquare,
} from "lucide-react"
import './DoctorProfile.css'

const DoctorProfileView = ({ 
  selectedDoctor, 
  isLiked, 
  setIsLiked, 
  activeButton, 
  setActiveButton, 
  isExpanded, 
  setIsExpanded, 
  handleBackClick, 
  handleBookAppointment, 
  handleNavClick 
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

  const handleProfileClick = () => {
    setActiveButton(activeButton === "profile" ? null : "profile")
  }

  const handleEditClick = () => {
    setActiveButton(activeButton === "edit" ? null : "edit")
  }

  const handleStarClick = () => {
    setActiveButton(activeButton === "star" ? null : "star")
  }

  const handleChatClick = () => {
    setActiveButton(activeButton === "chat" ? null : "chat")
  }

  return (
    <div className="modern-doctor-profile">
      {/* Status Bar */}
      <div className="status-bar">
        <span>9:41</span>
        <div className="status-icons">
          <div className="signal-dots">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
          <span className="status-text">📶 📶 🔋</span>
        </div>
      </div>

      {/* Header */}
      <div className="modern-profile-header">
        <button className="modern-back-btn" onClick={handleBackClick} title="Go back to Home">
          <ChevronLeft size={22} strokeWidth={2.5} />
        </button>
        <h1 className="modern-header-title">Doctor Profile</h1>
        <div className="header-spacer" style={{width: '40px'}}></div>
      </div>

      {/* Main Content Container */}
      <div className="profile-content-container">
        {/* Doctor Card */}
        <div className="doctor-profile-card">
          {/* Doctor Image with Like Button */}
          <div className="doctor-image-section">
            <div className="image-container">
              <img 
                src={selectedDoctor.image} 
                alt={selectedDoctor.name} 
                className="profile-doctor-image" 
              />
              <div 
                className={`simple-heart-btn ${isLiked ? "liked" : ""}`} 
                onClick={handleHeartClick}
              >
                {isLiked ? "❤️" : "🤍"}
              </div>
            </div>
          </div>

          {/* Doctor Information */}
          <div className="doctor-profile-info">
            <h2 className="profile-doctor-name">{selectedDoctor.name}</h2>
            <p className="profile-doctor-specialty">{selectedDoctor.specialty}</p>
            <p className="profile-doctor-hospital">Metro Hospital</p>

            {/* Rating */}
            <div className="profile-rating-container">
              <div className="rating-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star 
                    key={star} 
                    className="rating-star filled" 
                    size={16}
                    fill="#fbbf24"
                    stroke="#fbbf24"
                  />
                ))}
              </div>
              <span className="profile-rating-text">
                {selectedDoctor.rating} ({selectedDoctor.reviews} reviews)
              </span>
            </div>

            {/* Fee */}
            <div className="fee-container">
              <span className="fee-label">Consultation Fee:</span>
              <span className="fee-amount">{selectedDoctor.fee}</span>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="profile-statistics">
            <div className="stat-card">
              <div className="stat-number">{selectedDoctor.patients}</div>
              <div className="stat-label">Patients</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{selectedDoctor.years}</div>
              <div className="stat-label">Experience</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{selectedDoctor.rating}</div>
              <div className="stat-label">Rating</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{selectedDoctor.reviews}+</div>
              <div className="stat-label">Reviews</div>
            </div>
          </div>

          {/* About Section */}
          <div className="profile-about-section">
            <h3 className="profile-about-title">About Doctor</h3>
            <div className="about-content">
              <p className="profile-about-text">
                {isExpanded ? (
                  <>
                    {selectedDoctor.about} With extensive experience in the field, this doctor has contributed significantly
                    to patient care and medical research, earning recognition for exceptional service and dedication to
                    healthcare excellence.{" "}
                    <span className="profile-read-more" onClick={() => setIsExpanded(false)}>
                      Read Less
                    </span>
                  </>
                ) : (
                  <>
                    {selectedDoctor.about.substring(0, 150)}...{" "}
                    <span className="profile-read-more" onClick={() => setIsExpanded(true)}>
                      Read More
                    </span>
                  </>
                )}
              </p>
            </div>
          </div>

          {/* Book Appointment Button */}
          <button className="modern-book-btn" onClick={handleBookAppointment}>
            <Calendar size={20} />
            Book Appointment
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="modern-bottom-nav">
        <div className="nav-item" onClick={() => handleNavClick("home")}>
          <Home className="nav-icon" size={24} />
          <span className="nav-label">Home</span>
        </div>
        <div className="nav-item" onClick={() => handleNavClick("appointments")}>
          <Calendar className="nav-icon" size={24} />
          <span className="nav-label">Appointments</span>
        </div>
        <div className="nav-item" onClick={() => handleNavClick("favorites")}>
          <Heart className="nav-icon" size={24} />
          <span className="nav-label">Favorites</span>
        </div>
        <div className="nav-item" onClick={() => handleNavClick("profile")}>
          <User className="nav-icon" size={24} />
          <span className="nav-label">Profile</span>
        </div>
      </div>
    </div>
  )
}

export default DoctorProfileView
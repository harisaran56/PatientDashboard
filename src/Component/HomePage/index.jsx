"use client"

import { useState, useEffect, useRef } from "react"
import {
  ChevronLeft,
  Search,
  Settings,
  Bell,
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
import AppointmentBookingApp from './AppointmentPage'
import DoctorProfileView from './DoctorProfile'
import AppointmentView from './AppointmentView'
import MyBookingView from './BookingPage'
import PatientDescriptionModal from './PatientDescriptionModal'
import ThankYouModal from './ThankYouModal'

// Import the CSS file
import './style.css'

const HealthcareApp = () => {
  const [currentView, setCurrentView] = useState("home")

  useEffect(() => {
    console.log('Current view changed to:', currentView)
  }, [currentView])
  const [selectedDoctor, setSelectedDoctor] = useState(null)
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0)
  const [searchText, setSearchText] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [activeButton, setActiveButton] = useState(null)
  
  // Appointment states
  const [selectedCommunicationMode, setSelectedCommunicationMode] = useState(null)
  const [selectedDate, setSelectedDate] = useState({ day: 'Tue', date: 5 })
  const [selectedTime, setSelectedTime] = useState('9:00 AM')
  const [showPatientDescriptionModal, setShowPatientDescriptionModal] = useState(false)
  const [showThankYouModal, setShowThankYouModal] = useState(false)
  
  const servicesRef = useRef(null)
  const typingRef = useRef(null)

  const searchQueries = [
    "Find a doctor !",
    "Search specialists",
    "Book appointment",
    "Emergency care",
    "Health checkup",
    "Cardiology",
    "Neurology",
    "Dermatology",
  ]

  const services = [
    { name: "Odontology", icon: "🦷", color: "service-blue" },
    { name: "Neurology", icon: "🧠", color: "service-blue" },
    { name: "Cardiology", icon: "❤️", color: "service-blue" },
    { name: "Dermatology", icon: "🏥", color: "service-blue" },
    { name: "Pediatrics", icon: "👶", color: "service-blue" },
    { name: "Orthopedics", icon: "🦴", color: "service-blue" },
  ]

  const doctors = [
    {
      id: 1,
      name: "Dr. Raj Agarwall",
      dept: "Endocrine",
      specialty: "Endocrinologist and Surgeon",
      exp: "15+ Yrs",
      fee: "Rs 400",
      rating: "5.0",
      reviews: 85,
      patients: "120+",
      years: "15+",
      image: "https://img.freepik.com/free-photo/portrait-male-health-worker_23-2148980804.jpg?semt=ais_hybrid&w=740",
      about:
        "Dr. Raj Agarwall is a highly experienced endocrinologist specialist in Metro Hospital. He has achieved several awards for his wonderful contribution to the medical field and diabetes management.",
    },
    {
      id: 2,
      name: "Dr.Sud",
      dept: "Medicine",
      specialty: "Internal Medicine Specialist",
      exp: "25+ Yrs",
      fee: " RS 400",
      rating: "5.0",
      reviews: 96,
      patients: "200+",
      years: "25+",
      image: "https://img.freepik.com/free-photo/portrait-male-health-worker_23-2148980804.jpg?semt=ais_hybrid&w=740",
      about:
        "Dr. Sud is a renowned internal medicine specialist with over 25 years of experience in treating various medical conditions and providing comprehensive healthcare.",
    },
    {
      id: 3,
      name: "Dr.Raj",
      dept: "Surgery",
      specialty: "Cardiologist and Surgeon",
      exp: "3+ Yrs",
      fee: " RS 500",
      rating: "5.0",
      reviews: 96,
      patients: "116+",
      years: "3+",
      image: "https://img.freepik.com/free-photo/portrait-male-health-worker_23-2148980804.jpg?semt=ais_hybrid&w=740",
      about:
        "Dr. Ali Uzair is the top most cardiologist specialist in Orbit Hospital in London, UK. He achieved several awards for his wonderful contribution to the medical field.",
    },
  ]

  const dates = [
    { day: 'Sun', date: 3 },
    { day: 'Mon', date: 4 },
    { day: 'Tue', date: 5 },
    { day: 'Wed', date: 6 },
    { day: 'Thu', date: 7 },
    { day: 'Fri', date: 8 },
    { day: 'Sat', date: 9 },
  ]

  const times = [
    '9:00 AM',
    '9:30 AM',
    '10:00 AM',
    '10:30 AM',
    '11:00 AM',
    '11:30 AM',
    '12:00 PM',
    '1:00 PM',
    '1:30 PM',
  ]

  // Auto-type effect for search bar
  useEffect(() => {
    if (currentView !== "home") return

    let currentQueryIndex = 0
    let currentCharIndex = 0
    let isDeleting = false

    const typeEffect = () => {
      const currentQuery = searchQueries[currentQueryIndex]

      if (isDeleting) {
        setSearchText(currentQuery.substring(0, currentCharIndex - 1))
        currentCharIndex--

        if (currentCharIndex === 0) {
          isDeleting = false
          currentQueryIndex = (currentQueryIndex + 1) % searchQueries.length
        }
      } else {
        setSearchText(currentQuery.substring(0, currentCharIndex + 1))
        currentCharIndex++

        if (currentCharIndex === currentQuery.length) {
          setTimeout(() => {
            isDeleting = true
          }, 2000)
        }
      }
    }

    if (isTyping) {
      typingRef.current = setInterval(typeEffect, isDeleting ? 50 : 100)
    }

    return () => {
      if (typingRef.current) {
        clearInterval(typingRef.current)
      }
    }
  }, [isTyping, currentView])

  // Start typing effect after component mounts
  useEffect(() => {
    if (currentView !== "home") return

    const timer = setTimeout(() => {
      setIsTyping(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [currentView])

  // Listen for navigate to booking event
  useEffect(() => {
    const handleNavigateToBooking = () => {
      setCurrentView("booking")
    }

    window.addEventListener('navigateToBooking', handleNavigateToBooking)
    return () => window.removeEventListener('navigateToBooking', handleNavigateToBooking)
  }, [])

  // Services auto-scroll effect
  useEffect(() => {
    if (currentView !== "home") return

    const interval = setInterval(() => {
      setCurrentServiceIndex((prev) => (prev + 1) % Math.ceil(services.length / 3))
    }, 3000)

    return () => clearInterval(interval)
  }, [services.length, currentView])

  useEffect(() => {
    if (servicesRef.current && currentView === "home") {
      const scrollAmount = currentServiceIndex * 300
      servicesRef.current.scrollTo({
        left: scrollAmount,
        behavior: "smooth",
      })
    }
  }, [currentServiceIndex, currentView])

  // Navigation functions
  const handleDoctorCardClick = (doctor) => {
    setSelectedDoctor(doctor)
    setCurrentView("doctorProfile")
    setIsLiked(false)
    setActiveButton(null)
    setIsExpanded(false)
  }

  const handleBackClick = () => {
    if (currentView === "booking") {
      setCurrentView("appointment")
    } else if (currentView === "appointment") {
      setCurrentView("doctorProfile")
    } else if (currentView === "appointments") {
      setCurrentView("home")
    } else {
      setCurrentView("home")
      setSelectedDoctor(null)
    }
  }

  // Doctor profile functions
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

  const handleBookAppointment = () => {
    setCurrentView("appointment")
    setSelectedCommunicationMode(null)
    setSelectedDate({ day: 'Tue', date: 5 })
    setSelectedTime('9:00 AM')
  }

  const handleNavClick = (section) => {
    console.log('Navigation clicked:', section)
    if (section === "home") {
      setCurrentView("home")
    } else if (section === "calendar" || section === "appointments") {
      console.log('Setting view to appointments')
      setCurrentView("appointments")
    }
    console.log('Current view after change:', currentView)
  }

  // Appointment functions
  const handleCommunicationModeClick = (mode) => {
    setSelectedCommunicationMode(mode)
  }

  const handleDateClick = (day, date) => {
    setSelectedDate({ day, date })
  }

  const handleTimeClick = (time) => {
    setSelectedTime(time)
  }

  const handleConfirmClick = () => {
    setShowPatientDescriptionModal(true)
  }

  const handleClosePatientDescriptionModal = () => {
    setShowPatientDescriptionModal(false)
  }

  // Booking page functions
  const handleConfirmAndPay = () => {
    setShowThankYouModal(true)
  }

  const handleCloseThankYouModal = () => {
    setShowThankYouModal(false)
    setCurrentView("home") // Navigate back to home after closing thank you modal
  }

  // Home View Component
  const HomeView = () => (
    <div className="home-container">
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
      <div className="header">
        <div className="header-left">
          <div className="profile-avatar">H</div>
        </div>
        <Bell className="header-icon" />
      </div>

      {/* Greeting */}
      <div className="greeting">
        <h1 className="greeting-text">
          Hello <span className="greeting-name">Hari !</span>
        </h1>
      </div>

      {/* Search Bar */}
      <div className="search-container">
        <div className="search-bar">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder={searchText || "Search..."}
            className="search-input"
            value=""
            onChange={() => {}}
            onFocus={() => {
              setIsTyping(false)
              setSearchText("")
            }}
            onBlur={() => {
              if (!searchText) {
                setTimeout(() => setIsTyping(true), 500)
              }
            }}
          />
          <Settings className="settings-icon" />
        </div>
      </div>

      {/* Services Section */}
      <div className="services-section">
        <h2 className="section-title">Services</h2>
        <div className="services-wrapper">
          <div ref={servicesRef} className="services-container">
            {services.map((service, index) => (
              <div key={index} className={`service-card ${service.color}`}>
                <span className="service-icon">{service.icon}</span>
                <span className="service-name">{service.name}</span>
              </div>
            ))}
          </div>

          {/* Scroll Indicators */}
          <div className="scroll-indicators">
            {Array.from({ length: Math.ceil(services.length / 3) }).map((_, index) => (
              <div key={index} className={`indicator ${index === currentServiceIndex ? "active" : ""}`} />
            ))}
          </div>
        </div>
      </div>

      {/* Doctors Section */}
      <div className="doctors-section">
        <h2 className="section-title">Top Doctors</h2>
        <div className="doctors-list">
          {doctors.map((doctor, index) => (
            <div key={index} className="doctor-card" onClick={() => handleDoctorCardClick(doctor)}>
              <div className="doctor-content">
                <div className="doctor-photo-container">
                  <img src={doctor.image} alt={doctor.name} className="doctor-photo" />
                </div>
                <div className="doctor-info">
                  <div className="doctor-details">
                    <div className="doctor-left">
                      <p className="doctor-name">Name: {doctor.name}</p>
                      <p className="doctor-dept">Dept: {doctor.dept}</p>
                      <p className="doctor-exp">Exp: {doctor.exp}</p>
                    </div>
                    <div className="doctor-right">
                      <p className="doctor-fee">{doctor.fee}</p>
                      <div className="doctor-rating">
                        <span className="rating-number">{doctor.rating}</span>
                        <Star className="star-icon" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-nav">
        <div className="nav-icons">
          <Home 
            className={`nav-icon ${currentView === "home" ? "active" : ""}`} 
            onClick={() => handleNavClick("home")} 
          />
          <Calendar 
            className={`nav-icon ${currentView === "appointments" ? "active" : ""}`} 
            onClick={() => handleNavClick("appointments")} 
          />
          <Heart 
            className={`nav-icon ${currentView === "favorites" ? "active" : ""}`} 
            onClick={() => handleNavClick("favorites")} 
          />
          <User 
            className={`nav-icon ${currentView === "profile" ? "active" : ""}`} 
            onClick={() => handleNavClick("profile")} 
          />
        </div>
        <div className="nav-indicator"></div>
      </div>
    </div>
  )









  return (
    <div className="app-wrapper">
      {currentView === "home" && <HomeView />}
      {currentView === "doctorProfile" && (
        <DoctorProfileView 
          selectedDoctor={selectedDoctor}
          isLiked={isLiked}
          setIsLiked={setIsLiked}
          activeButton={activeButton}
          setActiveButton={setActiveButton}
          isExpanded={isExpanded}
          setIsExpanded={setIsExpanded}
          handleBackClick={handleBackClick}
          handleBookAppointment={handleBookAppointment}
          handleNavClick={handleNavClick}
        />
      )}
      {currentView === "appointment" && (
        <AppointmentView 
          selectedDoctor={selectedDoctor}
          isLiked={isLiked}
          setIsLiked={setIsLiked}
          selectedCommunicationMode={selectedCommunicationMode}
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          dates={dates}
          times={times}
          handleBackClick={handleBackClick}
          handleCommunicationModeClick={handleCommunicationModeClick}
          handleDateClick={handleDateClick}
          handleTimeClick={handleTimeClick}
          handleConfirmClick={handleConfirmClick}
          showPatientDescriptionModal={showPatientDescriptionModal}
          PatientDescriptionModal={PatientDescriptionModal}
          handleClosePatientDescriptionModal={handleClosePatientDescriptionModal}
        />
      )}
      {currentView === "booking" && (
        <MyBookingView 
          selectedDoctor={selectedDoctor}
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          selectedCommunicationMode={selectedCommunicationMode}
          handleBackClick={handleBackClick}
          handleConfirmAndPay={handleConfirmAndPay}
          showThankYouModal={showThankYouModal}
          ThankYouModal={(props) => (
            <ThankYouModal 
              {...props}
              selectedDoctor={selectedDoctor}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              selectedCommunicationMode={selectedCommunicationMode}
            />
          )}
          handleCloseThankYouModal={handleCloseThankYouModal}
        />
      )}
      {currentView === "appointments" && <AppointmentBookingApp onBack={handleBackClick} />}
    </div>
  )
}

export default HealthcareApp
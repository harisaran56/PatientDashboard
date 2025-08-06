"use client"

import { useState } from "react"
import "./AppointmentPage.css"
import AppointmentDetails from "./AppointmentDetails"
import { Video, Phone, Clock, Eye, ArrowRight, MessageCircle, ChevronLeft } from "lucide-react"
import CommunicationHistory from "./CommunicationHistory"

// Helper function to convert 24-hour time to 12-hour format with AM/PM
const convertTo12HourFormat = (timeStr) => {
  // Handle both single time and time range formats
  if (timeStr.includes(" - ")) {
    const [startTime, endTime] = timeStr.split(" - ")
    return `${convertSingleTimeTo12Hour(startTime)} - ${convertSingleTimeTo12Hour(endTime)}`
  } else {
    return convertSingleTimeTo12Hour(timeStr)
  }
}

const convertSingleTimeTo12Hour = (timeStr) => {
  // If already in 12-hour format (contains AM/PM), return as is
  if (timeStr.includes("AM") || timeStr.includes("PM")) {
    return timeStr
  }
  
  const [hours, minutes] = timeStr.split(":").map(Number)
  const period = hours >= 12 ? "PM" : "AM"
  const displayHours = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours
  
  return `${displayHours}:${minutes.toString().padStart(2, "0")} ${period}`
}

// Add this helper function at the top of the AppointmentBookingApp component or outside it.
// It parses the "DD/MM/YYYY" date and "HH:MM - HH:MM" time to create an ISO string.
const createAppointmentDateTime = (dateStr, timeStr) => {
  const [day, month, year] = dateStr.split("/").map(Number)
  const [startTime] = timeStr.split(" - ") // Get "HH:MM"
  
  // Convert 12-hour format to 24-hour format for Date object
  let timeFor24Hour = startTime
  if (startTime.includes("AM") || startTime.includes("PM")) {
    const period = startTime.includes("PM") ? "PM" : "AM"
    const timeWithoutPeriod = startTime.replace(/\s?(AM|PM)/i, "")
    const [hours, minutes] = timeWithoutPeriod.split(":").map(Number)
    
    let hour24 = hours
    if (period === "PM" && hours !== 12) {
      hour24 = hours + 12
    } else if (period === "AM" && hours === 12) {
      hour24 = 0
    }
    
    timeFor24Hour = `${hour24}:${minutes.toString().padStart(2, "0")}`
  }
  
  const [hours, minutes] = timeFor24Hour.split(":").map(Number)

  // Month is 0-indexed in JavaScript Date object
  const appointmentDate = new Date(year, month - 1, day, hours, minutes)
  return appointmentDate.toISOString()
}

const AppointmentBookingApp = ({ isHomePage = true }) => {
  const [activeTab, setActiveTab] = useState("Upcoming")
  const [selectedDoctor, setSelectedDoctor] = useState(null)
  const [showCommunicationHistory, setShowCommunicationHistory] = useState(false)
  const [communicationType, setCommunicationType] = useState(null)
  const [showAppointmentDetails, setShowAppointmentDetails] = useState(false)
  const [selectedAppointment, setSelectedAppointment] = useState(null)
  const [selectedCommunicationMode, setSelectedCommunicationMode] = useState(null)
  const [activeFilter, setActiveFilter] = useState(null) // New state for communication filter

  // Navigation function for back button
  const handleBackToHome = () => {
    window.location.href = "/"
  }

  // Complete appointments data for all tabs
  const allAppointments = {
    upcoming: [
      {
        id: 1,
        doctorName: "Dr.Amir",
        date: "22/09/2025", // Updated date to be in the future
        time: "11:00 AM - 12:00 PM",
        appointmentDateTime: createAppointmentDateTime("22/09/2025", "11:00 AM - 12:00 PM"),
        image:
          "https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg",
        status: "confirmed",
        type: "Follow-up",
        hospital: "PURNIMA DENTAL CLINIC",
        experience: "10 Years",
        visit: "Morning",
        preferredCommunication: "video",
        patient: {
          name: "GordXRohit",
          id: "UJUR6754",
          dob: "26-05-2002",
          height: "185cm",
          gender: "Male",
          bloodGroup: "B+",
        },
      },
      {
        id: 2,
        doctorName: "Dr.Sarah",
        date: "21/10/2025", // Updated date to be in the future
        time: "9:30 AM - 10:30 AM",
        appointmentDateTime: createAppointmentDateTime("21/10/2025", "9:30 AM - 10:30 AM"),
        image:
          "https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg",
        status: "confirmed",
        type: "Consultation",
        hospital: "CITY MEDICAL CENTER",
        experience: "8 Years",
        visit: "Morning",
        preferredCommunication: "audio",
        patient: {
          name: "GordXRohit",
          id: "UJUR6754",
          dob: "26-05-2002",
          height: "185cm",
          gender: "Male",
          bloodGroup: "B+",
        },
      },
      {
        id: 3,
        doctorName: "Dr.Michael",
        date: "02/11/2025", // Updated date to be in the future
        time: "2:00 PM - 3:00 PM",
        appointmentDateTime: createAppointmentDateTime("02/11/2025", "2:00 PM - 3:00 PM"),
        image:
          "https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg",
        status: "pending",
        type: "Check-up",
        hospital: "GENERAL HOSPITAL",
        experience: "12 Years",
        visit: "Afternoon",
        preferredCommunication: "chat",
        patient: {
          name: "GordXRohit",
          id: "UJUR6754",
          dob: "26-05-2002",
          height: "185cm",
          gender: "Male",
          bloodGroup: "B+",
        },
      },
      {
        id: 4,
        doctorName: "Dr.Lisa",
        date: "29/11/2025", // Updated date to be in the future
        time: "4:30 PM - 5:30 PM",
        appointmentDateTime: createAppointmentDateTime("29/11/2025", "4:30 PM - 5:30 PM"),
        image:
          "https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg",
        status: "confirmed",
        type: "Therapy",
        hospital: "WELLNESS CENTER",
        experience: "15 Years",
        visit: "Evening",
        preferredCommunication: "audio",
        patient: {
          name: "GordXRohit",
          id: "UJUR6754",
          dob: "26-05-2002",
          height: "185cm",
          gender: "Male",
          bloodGroup: "B+",
        },
      },
      {
        id: 5,
        doctorName: "Dr.James",
        date: "30/12/2025", // Updated date to be in the future
        time: "10:15 AM - 11:15 AM",
        appointmentDateTime: createAppointmentDateTime("30/12/2025", "10:15 AM - 11:15 AM"),
        image:
          "https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg",
        status: "confirmed",
        type: "Surgery Consultation",
        hospital: "SURGICAL CENTER",
        experience: "20 Years",
        visit: "Morning",
        preferredCommunication: "chat",
        patient: {
          name: "GordXRohit",
          id: "UJUR6754",
          dob: "26-05-2002",
          height: "185cm",
          gender: "Male",
          bloodGroup: "B+",
        },
      },
    ],
    completed: [
      {
        id: 6,
        doctorName: "Dr.Amir",
        date: "24/05/2025",
        time: "11:00 AM - 12:00 PM",
        appointmentDateTime: createAppointmentDateTime("24/05/2025", "11:00 AM - 12:00 PM"),
        image:
          "https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg",
        status: "completed",
        type: "Follow-up",
        rating: 5,
        notes: "Treatment plan discussed. Patient responding well to medication.",
        hospital: "PURNIMA DENTAL CLINIC",
        experience: "10 Years",
        visit: "Morning",
        patient: {
          name: "GordXRohit",
          id: "UJUR6754",
          dob: "26-05-2002",
          height: "185cm",
          gender: "Male",
          bloodGroup: "B+",
        },
      },
      {
        id: 7,
        doctorName: "Dr.Sarah",
        date: "23/05/2025",
        time: "1:30 PM - 2:30 PM",
        appointmentDateTime: createAppointmentDateTime("23/05/2025", "1:30 PM - 2:30 PM"),
        image:
          "https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg",
        status: "completed",
        type: "Lab Results",
        rating: 4,
        notes: "Blood test results reviewed. All parameters within normal range.",
        hospital: "CITY MEDICAL CENTER",
        experience: "8 Years",
        visit: "Afternoon",
        patient: {
          name: "GordXRohit",
          id: "UJUR6754",
          dob: "26-05-2002",
          height: "185cm",
          gender: "Male",
          bloodGroup: "B+",
        },
      },
      {
        id: 8,
        doctorName: "Dr.Michael",
        date: "22/05/2025",
        time: "9:00 AM - 10:00 AM",
        appointmentDateTime: createAppointmentDateTime("22/05/2025", "9:00 AM - 10:00 AM"),
        image:
          "https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg",
        status: "completed",
        type: "Physical Exam",
        rating: 5,
        notes: "Annual physical examination completed. Overall health is excellent.",
        hospital: "GENERAL HOSPITAL",
        experience: "12 Years",
        visit: "Morning",
        patient: {
          name: "GordXRohit",
          id: "UJUR6754",
          dob: "26-05-2002",
          height: "185cm",
          gender: "Male",
          bloodGroup: "B+",
        },
      },
      {
        id: 9,
        doctorName: "Dr.Lisa",
        date: "21/05/2025",
        time: "3:45 PM - 4:45 PM",
        appointmentDateTime: createAppointmentDateTime("21/05/2025", "3:45 PM - 4:45 PM"),
        image:
          "https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg",
        status: "completed",
        type: "Therapy Session",
        rating: 5,
        notes: "Good progress in therapy. Continue with current treatment plan.",
        hospital: "WELLNESS CENTER",
        experience: "15 Years",
        visit: "Afternoon",
        patient: {
          name: "GordXRohit",
          id: "UJUR6754",
          dob: "26-05-2002",
          height: "185cm",
          gender: "Male",
          bloodGroup: "B+",
        },
      },
    ],
    history: [
      {
        id: 10,
        doctorName: "Dr.Amir",
        date: "15/05/2025",
        time: "11:00 AM - 12:00 PM",
        appointmentDateTime: createAppointmentDateTime("15/05/2025", "11:00 AM - 12:00 PM"),
        image:
          "https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg",
        status: "completed",
        type: "Initial Consultation",
        rating: 5,
        notes: "First visit. Diagnosis established and treatment plan created.",
        hospital: "PURNIMA DENTAL CLINIC",
        experience: "10 Years",
        visit: "Morning",
        patient: {
          name: "GordXRohit",
          id: "UJUR6754",
          dob: "26-05-2002",
          height: "185cm",
          gender: "Male",
          bloodGroup: "B+",
        },
      },
      {
        id: 11,
        doctorName: "Dr.Robert",
        date: "10/05/2025",
        time: "4:30 PM - 5:30 PM",
        appointmentDateTime: createAppointmentDateTime("10/05/2025", "4:30 PM - 5:30 PM"),
        image:
          "https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg",
        status: "cancelled",
        type: "Consultation",
        notes: "Appointment cancelled by patient due to emergency.",
        hospital: "METRO CLINIC",
        experience: "7 Years",
        visit: "Afternoon",
        patient: {
          name: "GordXRohit",
          id: "UJUR6754",
          dob: "26-05-2002",
          height: "185cm",
          gender: "Male",
          bloodGroup: "B+",
        },
      },
      {
        id: 12,
        doctorName: "Dr.Sarah",
        date: "08/05/2025",
        time: "10:00 AM - 11:00 AM",
        appointmentDateTime: createAppointmentDateTime("08/05/2025", "10:00 AM - 11:00 AM"),
        image:
          "https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg",
        status: "completed",
        type: "Vaccination",
        rating: 4,
        notes: "Annual flu vaccination administered. No adverse reactions.",
        hospital: "CITY MEDICAL CENTER",
        experience: "8 Years",
        visit: "Morning",
        patient: {
          name: "GordXRohit",
          id: "UJUR6754",
          dob: "26-05-2002",
          height: "185cm",
          gender: "Male",
          bloodGroup: "B+",
        },
      },
      {
        id: 13,
        doctorName: "Dr.Michael",
        date: "03/05/2025",
        time: "4:00 PM - 5:00 PM",
        appointmentDateTime: createAppointmentDateTime("03/05/2025", "4:00 PM - 5:00 PM"),
        image:
          "https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg",
        status: "no-show",
        type: "Follow-up",
        notes: "Patient did not show up for scheduled appointment.",
        hospital: "GENERAL HOSPITAL",
        experience: "12 Years",
        visit: "Evening",
        patient: {
          name: "GordXRohit",
          id: "UJUR6754",
          dob: "26-05-2002",
          height: "185cm",
          gender: "Male",
          bloodGroup: "B+",
        },
      },
      {
        id: 14,
        doctorName: "Dr.Emily",
        date: "28/04/2025",
        time: "11:30 AM - 12:30 PM",
        appointmentDateTime: createAppointmentDateTime("28/04/2025", "11:30 AM - 12:30 PM"),
        image:
          "https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg",
        status: "completed",
        type: "Specialist Referral",
        rating: 5,
        notes: "Referred to cardiology specialist. All necessary documents provided.",
        hospital: "HEART CENTER",
        experience: "18 Years",
        visit: "Morning",
        patient: {
          name: "GordXRohit",
          id: "UJUR6754",
          dob: "26-05-2002",
          height: "185cm",
          gender: "Male",
          bloodGroup: "B+",
        },
      },
    ],
  }

  // Get appointments based on active tab and communication filter
  const getCurrentAppointments = () => {
    const appointments = allAppointments[activeTab.toLowerCase()] || []
    
    // If no filter is active or not on Upcoming tab, return all appointments
    if (!activeFilter || activeTab !== "Upcoming") {
      return appointments
    }
    
    // Filter appointments based on communication mode
    return appointments.filter(appointment => 
      appointment.preferredCommunication === activeFilter
    )
  }

  const handleCommunication = (type) => {
    if (activeTab === "Upcoming") {
      // In Upcoming tab, handle filtering
      if (activeFilter === type) {
        setActiveFilter(null)
        setCommunicationType(null)
      } else {
        setActiveFilter(type)
        setCommunicationType(type)
      }
      setShowCommunicationHistory(false)
    } else {
      // In other tabs, handle communication history
      if (showCommunicationHistory && communicationType === type) {
        // If clicking the same type again, close the communication history
        setShowCommunicationHistory(false)
        setCommunicationType(null)
      } else {
        // Show communication history for the selected type
        setShowCommunicationHistory(true)
        setCommunicationType(type)
      }
      setActiveFilter(null)
    }
  }

  const handleAppointmentClick = (appointment) => {
    setSelectedAppointment(appointment)
    setSelectedCommunicationMode(appointment.preferredCommunication || "video") // Set initial mode from appointment data
    setShowAppointmentDetails(true)
  }

  const handleCancelBooking = () => {
    // Handle cancel booking logic here
    alert("Booking cancelled successfully!")
    setShowAppointmentDetails(false)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed":
        return "#28a745"
      case "pending":
        return "#ffc107"
      case "completed":
        return "#4169e1"
      case "cancelled":
        return "#dc3545"
      case "no-show":
        return "#6c757d"
      default:
        return "#4169e1"
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case "confirmed":
        return "Confirmed"
      case "pending":
        return "Pending"
      case "completed":
        return "Completed"
      case "cancelled":
        return "Cancelled"
      case "no-show":
        return "No Show"
      default:
        return status
    }
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < rating ? "filled" : ""}`}>
        ★
      </span>
    ))
  }

  // Show appointment details if selected
  if (showAppointmentDetails) {
    return (
      <AppointmentDetails
        appointment={selectedAppointment}
        onBack={() => setShowAppointmentDetails(false)}
        onCancel={handleCancelBooking}
        selectedCommunicationMode={selectedCommunicationMode}
        setSelectedCommunicationMode={setSelectedCommunicationMode}
      />
    )
  }

  return (
    <div className="mobile-container">
      {/* Status Bar */}
      <div className="status-bar">
        <div className="time">9:41</div>
        <div className="status-icons">
          <div className="signal-icon"></div>
          <div className="wifi-icon"></div>
          <div className="battery-icon"></div>
        </div>
      </div>

      {/* Header */}
      <div className={`header ${isHomePage ? 'home-header' : ''}`}>
        <button className="back-btn" onClick={handleBackToHome}>
          <ChevronLeft className="back-icon" size={24} />
        </button>
        <h1 className="title">My Appointments</h1>
        <button className="notification-button">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Tabs */}
      <div className="tabs">
        {["Upcoming", "Completed", "History"].map((tab) => (
          <button 
            key={tab} 
            className={`tab ${activeTab === tab ? "active" : ""}`} 
            onClick={() => {
              setActiveTab(tab)
              // Reset states when changing tabs
              setActiveFilter(null)
              setCommunicationType(null)
              setShowCommunicationHistory(false)
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="action-buttons">
        <button 
          className={`action-button video ${activeFilter === "video" ? "active" : ""}`} 
          onClick={() => handleCommunication("video")}
          title={activeFilter === "video" ? "Show all appointments" : "Show video appointments"}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M23 7L16 12L23 17V7Z"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M14 5H3C1.89543 5 1 5.89543 1 7V17C1 18.1046 1.89543 19 3 19H14C15.1046 19 16 18.1046 16 17V7C16 5.89543 15.1046 5 14 5Z"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button 
          className={`action-button call ${activeFilter === "audio" ? "active" : ""}`} 
          onClick={() => handleCommunication("audio")}
          title={activeFilter === "audio" ? "Show all appointments" : "Show audio appointments"}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M22 16.92V19.92C22 20.4704 21.7893 20.9996 21.4142 21.3747C21.0391 21.7498 20.5099 21.9605 19.96 21.96C16.4289 21.7383 13.0266 20.5756 10.1 18.59C7.37388 16.7737 5.06898 14.4688 3.25 11.74C1.25 8.79 0.0873 5.37 0 1.82C0.00008 1.27107 0.210873 0.743585 0.585048 0.368988C0.959223 -0.00560844 1.48812 -0.215512 2.04 -0.21H5.04C6.0991 -0.224619 6.9855 0.517644 7.11 1.56C7.23 2.84 7.47 4.09 7.83 5.3C8.0205 5.8926 7.90089 6.54344 7.51 7.01L6.09 8.43C7.78 11.2569 10.0831 13.5599 12.91 15.25L14.33 13.83C14.7966 13.4391 15.4474 13.3195 16.04 13.51C17.25 13.87 18.5 14.11 19.78 14.23C20.8371 14.3575 21.5891 15.2693 21.56 16.34L22 16.92Z"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button 
          className={`action-button message ${activeFilter === "chat" ? "active" : ""}`} 
          onClick={() => handleCommunication("chat")}
          title={activeFilter === "chat" ? "Show all appointments" : "Show chat appointments"}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Appointments List */}
      <div className="appointments-list">
        {getCurrentAppointments().length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📅</div>
            <h3>No {activeTab.toLowerCase()} appointments</h3>
            <p>You don't have any {activeTab.toLowerCase()} appointments at the moment.</p>
          </div>
        ) : (
          getCurrentAppointments().map((appointment) => (
            <div key={appointment.id} className={`appointment-card ${activeTab.toLowerCase()}`}>
              <div className="doctor-image">
                <img src={appointment.image || "/placeholder.svg"} alt={appointment.doctorName} />
              </div>
              <div className="appointment-details">
                <div className="appointment-header">
                  <h3 className="doctor-name">{appointment.doctorName}</h3>
                  <span
                    className="status-badge"
                    style={{
                      backgroundColor: getStatusColor(appointment.status),
                    }}
                  >
                    {getStatusText(appointment.status)}
                  </span>
                </div>
                <p className="appointment-type">{appointment.type}</p>
                <p className="appointment-date">{appointment.date}</p>
                <p className="appointment-time">{appointment.time}</p>
                {appointment.location && <p className="appointment-location">📍 {appointment.location}</p>}

                {/* Show rating for completed appointments */}
                {activeTab === "Completed" && appointment.rating && (
                  <div className="rating">{renderStars(appointment.rating)}</div>
                )}

                {/* Show notes for completed/history appointments */}
                {(activeTab === "Completed" || activeTab === "History") && appointment.notes && (
                  <p className="appointment-notes">{appointment.notes}</p>
                )}
              </div>

              <div className="card-actions">
                {activeTab === "Upcoming" && (
                  <>
                    {appointment.preferredCommunication === "video" && (
                      <button
                        className="card-action-button"
                        onClick={() => {
                          setSelectedAppointment(appointment)
                          setSelectedCommunicationMode("video")
                          setShowAppointmentDetails(true)
                        }}
                        title="Start video call"
                      >
                        <Video size={18} />
                      </button>
                    )}
                    {appointment.preferredCommunication === "audio" && (
                      <button
                        className="card-action-button"
                        onClick={() => {
                          setSelectedAppointment(appointment)
                          setSelectedCommunicationMode("audio")
                          setShowAppointmentDetails(true)
                        }}
                        title="Start audio call"
                      >
                        <Phone size={18} />
                      </button>
                    )}
                    {appointment.preferredCommunication === "chat" && (
                      <button
                        className="card-action-button"
                        onClick={() => {
                          setCommunicationType("message")
                          setShowCommunicationHistory(true)
                        }}
                        title="View message history"
                      >
                        <MessageCircle size={18} />
                      </button>
                    )}
                    <button className="reschedule-button">
                      <Clock size={18} />
                    </button>
                  </>
                )}

                {(activeTab === "Completed" || activeTab === "History") && (
                  <button className="view-details-button">
                    <Eye size={18} />
                  </button>
                )}

                <button className="view-details" onClick={() => handleAppointmentClick(appointment)}>
                  <ArrowRight size={24} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-nav">
        <button className="nav-button" onClick={handleBackToHome}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z"
              stroke="#666"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button className="nav-button">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect
              x="3"
              y="4"
              width="18"
              height="18"
              rx="2"
              stroke="#666"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1="16"
              y1="2"
              x2="16"
              y2="6"
              stroke="#666"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1="8"
              y1="2"
              x2="8"
              y2="6"
              stroke="#666"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1="3"
              y1="10"
              x2="21"
              y2="10"
              stroke="#666"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button className="nav-button">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M20.84 4.61C20.3292 4.099 19.7228 3.69364 19.0554 3.41708C18.3879 3.14052 17.6725 2.99817 16.95 2.99817C16.2275 2.99817 15.5121 3.14052 14.8447 3.41708C14.1773 3.69364 13.5709 4.099 13.06 4.61C12.5491 5.121 12.2384 5.75019 12.2384 6.4V18C12.2384 18.6498 12.5491 19.279 13.06 19.79C13.5709 20.301 14.1773 20.7064 14.8447 20.983C15.5121 21.2596 16.2275 21.401 16.95 21.401C17.6725 21.401 18.3879 21.2596 19.0554 20.983C19.7228 20.7064 20.3292 20.301 20.84 19.79C21.3509 19.279 21.6616 18.6498 21.6616 18V6C21.6616 5.35021 21.3509 4.72094 20.84 4.61Z"
              stroke="#666"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button className="nav-button">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21"
              stroke="#666"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z"
              stroke="#666"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div className="nav-indicator"></div>
      </div>

      {/* Communication Modals */}
      {showCommunicationHistory && (
        <CommunicationHistory type={communicationType} onClose={() => setShowCommunicationHistory(false)} />
      )}
    </div>
  )
}

export default AppointmentBookingApp

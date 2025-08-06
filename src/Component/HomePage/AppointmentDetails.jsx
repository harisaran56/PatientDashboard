"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import {
  ArrowLeft,
  Video,
  PhoneOff,
  Mic,
  VideoOff,
  MicOff,
  CameraOff,
  Volume2,
  VolumeX,
  Phone,
  MessageSquare,
  Paperclip,
  ImageIcon,
} from "lucide-react"
import "./AppointmentDetails.css"

// Helper function to calculate appointment duration in seconds
const calculateAppointmentDuration = (timeSlot, testMode = false) => {
  // In test mode, use shorter durations for demonstration
  if (testMode) {
    return 10 // 10 seconds for testing
  }
  
  if (!timeSlot || !timeSlot.includes(" - ")) {
    return 60 * 60 // Default 1 hour in seconds
  }
  
  const [startTime, endTime] = timeSlot.split(" - ")
  
  const parseTime = (timeStr) => {
    const timeRegex = /(\d{1,2}):(\d{2})\s?(AM|PM)/i
    const match = timeStr.match(timeRegex)
    
    if (!match) return 0
    
    let hours = parseInt(match[1])
    const minutes = parseInt(match[2])
    const period = match[3].toUpperCase()
    
    if (period === "PM" && hours !== 12) hours += 12
    if (period === "AM" && hours === 12) hours = 0
    
    return hours * 60 + minutes // Return minutes
  }
  
  const startMinutes = parseTime(startTime)
  const endMinutes = parseTime(endTime)
  
  let durationMinutes = endMinutes - startMinutes
  if (durationMinutes <= 0) {
    durationMinutes += 24 * 60 // Handle next day scenario
  }
  
  return durationMinutes * 60 // Convert to seconds
}

// Custom hook for reverse timer (countdown from duration to 0)
const useReverseTimer = (durationInSeconds, onComplete) => {
  const [timeRemaining, setTimeRemaining] = useState(durationInSeconds)
  const [isActive, setIsActive] = useState(false)
  const intervalRef = useRef(null)
  const onCompleteRef = useRef(onComplete)

  // Update the ref when onComplete changes
  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  // Update timeRemaining when duration changes (but only if not active)
  useEffect(() => {
    if (!isActive) {
      setTimeRemaining(durationInSeconds)
    }
  }, [durationInSeconds, isActive])

  const start = useCallback(() => {
    console.log(`Timer: Starting reverse timer with ${durationInSeconds} seconds`)
    // Clear any existing interval first
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    setTimeRemaining(durationInSeconds)
    setIsActive(true)
  }, [durationInSeconds])

  const stop = useCallback(() => {
    console.log('Timer: Stopping timer')
    setIsActive(false)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const reset = useCallback(() => {
    console.log('Timer: Resetting timer')
    setTimeRemaining(durationInSeconds)
    setIsActive(false)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [durationInSeconds])

  useEffect(() => {
    if (isActive && !intervalRef.current) {
      console.log('Timer: Setting up interval')
      intervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          console.log(`Timer: ${prev} seconds remaining`)
          if (prev <= 1) {
            console.log('Timer: Time expired! Calling onComplete')
            setIsActive(false)
            try {
              if (onCompleteRef.current) {
                onCompleteRef.current()
              }
            } catch (error) {
              console.error('Timer: Error calling onComplete:', error)
            }
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else if (!isActive && intervalRef.current) {
      console.log('Timer: Clearing interval')
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }

    return () => {
      if (intervalRef.current) {
        console.log('Timer: Cleanup - clearing interval')
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [isActive])

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    
    if (hours > 0) {
      return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
    }
    return `${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  return {
    timeRemaining,
    isActive,
    start,
    stop,
    reset,
    formatTime: formatTime(timeRemaining),
    isCompleted: timeRemaining === 0
  }
}

// Placeholder for Audio Call Interface
const AudioCallInterface = ({ onEndCall, doctorName = "Dr.Raj, India", doctorImage = "/placeholder.svg", appointmentTimeSlot = "10:00 AM - 11:00 AM" }) => {
  const [isMicOn, setIsMicOn] = useState(true)
  const [isSpeakerOn, setIsSpeakerOn] = useState(false) // Default to earpiece, toggle for speaker
  const [callState, setCallState] = useState("connecting") // 'connecting', 'ringing', 'active'
  
  // Enable test mode for demonstration (30 seconds instead of full duration)
  const isTestMode = process.env.NODE_ENV === 'development'
  
  // Calculate appointment duration and setup reverse timer
  const appointmentDuration = calculateAppointmentDuration(appointmentTimeSlot, isTestMode)
  
  const handleCallComplete = useCallback(() => {
    console.log('Audio Call: handleCallComplete called')
    setCallState("ended")
    setTimeout(() => {
      onEndCall()
    }, 2000) // Show "Time's up" message for 2 seconds before ending
  }, [onEndCall])
  
  const reverseTimer = useReverseTimer(appointmentDuration, handleCallComplete)

  useEffect(() => {
    console.log(`Audio Call: Appointment duration set to ${appointmentDuration} seconds (Test mode: ${isTestMode})`)
  }, [appointmentDuration, isTestMode])

  useEffect(() => {
    let connectTimer
    let ringTimer

    if (callState === "connecting") {
      connectTimer = setTimeout(() => {
        setCallState("ringing")
      }, 2000) // Simulate connecting for 2 seconds
    } else if (callState === "ringing") {
      ringTimer = setTimeout(() => {
        setCallState("active")
        console.log('Audio Call: Starting reverse timer')
        reverseTimer.start() // Start the reverse timer when call becomes active
      }, 3000) // Simulate ringing for 3 seconds
    }

    return () => {
      clearTimeout(connectTimer)
      clearTimeout(ringTimer)
    }
  }, [callState])

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`
  }

  const getCallStatusText = () => {
    switch (callState) {
      case "connecting":
        return "Connecting..."
      case "ringing":
        return "Ringing..."
      case "active":
        return `${isTestMode ? '[TEST] ' : ''}Time Left: ${reverseTimer.formatTime}`
      case "ended":
        return "Time's up!"
      default:
        return ""
    }
  }

  const toggleMicrophone = () => {
    setIsMicOn((prev) => !prev)
    // In a real app, you'd control the audio track here
  }

  const toggleSpeaker = () => {
    setIsSpeakerOn((prev) => !prev)
    // In a real app, you'd switch audio output device here
  }

  const handleEndCall = () => {
    reverseTimer.stop()
    onEndCall()
  }

  return (
    <div className="video-call-container audio-call-ui">
      <div className="status-bar">
        <span className="time">{new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
        <div className="status-icons">
          <span className="icon">📶</span>
          <span className="icon">📡</span>
          <span className="icon">🔋</span>
        </div>
      </div>

      <div className="call-header">
        <button className="back-button" onClick={handleEndCall} aria-label="End call">
          <ArrowLeft className="icon" />
        </button>
        <div className="contact-info">
          <span className="contact-name">{doctorName}</span>
          <span className="call-type">Audio Call</span>
        </div>
      </div>

      <div className="main-call-content">
        <div className="doctor-avatar-large-call">
          <img src={doctorImage || "/placeholder.svg"} alt={doctorName} className="doctor-image" />
        </div>
        <p className="call-status-text">{getCallStatusText()}</p>
      </div>

      <div className="control-bar audio-controls">
        <button
          className={`control-button mic-toggle ${!isMicOn ? "off" : ""}`}
          onClick={toggleMicrophone}
          aria-label={isMicOn ? "Mute microphone" : "Unmute microphone"}
          title={isMicOn ? "Mute microphone" : "Unmute microphone"}
        >
          {isMicOn ? <Mic className="icon" /> : <MicOff className="icon" />}
        </button>

        <button className="control-button end-call" onClick={handleEndCall} aria-label="End call" title="End call">
          <PhoneOff className="icon" />
        </button>

        <button
          className={`control-button speaker-toggle ${isSpeakerOn ? "on" : ""}`}
          onClick={toggleSpeaker}
          aria-label={isSpeakerOn ? "Turn speaker off" : "Turn speaker on"}
          title={isSpeakerOn ? "Turn speaker off" : "Turn speaker on"}
        >
          {isSpeakerOn ? <Volume2 className="icon" /> : <VolumeX className="icon" />}
        </button>
      </div>
    </div>
  )
}

// Placeholder for Chat Interface
const ChatInterface = ({ onEndCall, doctorName = "Dr.Raj, India", doctorImage = "/placeholder.svg", appointmentTimeSlot = "10:00 AM - 11:00 AM" }) => {
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState([
    { id: 1, sender: "doctor", text: `Hello! How can I help you today? - ${doctorName}` },
    { id: 2, sender: "user", text: "Hi Doctor, I have a few questions about my recent check-up." },
  ])
  const messagesEndRef = useRef(null)
  const [notification, setNotification] = useState({ show: false, message: "" })
  const [chatEnded, setChatEnded] = useState(false)
  
  // Enable test mode for demonstration (30 seconds instead of full duration)
  const isTestMode = process.env.NODE_ENV === 'development'
  
  // Calculate appointment duration and setup reverse timer
  const appointmentDuration = calculateAppointmentDuration(appointmentTimeSlot, isTestMode)
  
  const handleChatComplete = useCallback(() => {
    console.log('Chat: handleChatComplete called')
    setChatEnded(true)
    setMessages(prev => [...prev, { 
      id: prev.length + 1, 
      sender: "system", 
      text: "Your appointment time has ended. Thank you for your consultation!" 
    }])
    setTimeout(() => {
      onEndCall()
    }, 5000) // Show end message for 5 seconds before ending
  }, [onEndCall])
  
  const reverseTimer = useReverseTimer(appointmentDuration, handleChatComplete)
  
  // Start timer when chat loads
  useEffect(() => {
    console.log(`Chat: Appointment duration set to ${appointmentDuration} seconds (Test mode: ${isTestMode})`)
    console.log('Chat: Starting reverse timer')
    reverseTimer.start()
    return () => reverseTimer.stop()
  }, [appointmentDuration, isTestMode])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(scrollToBottom, [messages])

  const showTempNotification = (msg) => {
    setNotification({ show: true, message: msg })
    setTimeout(() => {
      setNotification({ show: false, message: "" })
    }, 2000)
  }

  const handleSendMessage = () => {
    if (message.trim() && !chatEnded) {
      setMessages([...messages, { id: messages.length + 1, sender: "user", text: message.trim() }])
      setMessage("")
      // Simulate doctor response
      setTimeout(() => {
        if (!chatEnded) {
          setMessages((prev) => [
            ...prev,
            {
              id: prev.length + 1,
              sender: "doctor",
              text: "Thank you for your message. Please elaborate on your questions.",
            },
          ])
        }
      }, 1500)
    }
  }

  const handleAttachFile = () => {
    showTempNotification("File attachment not implemented yet.")
  }

  const handleAttachImage = () => {
    showTempNotification("Image attachment not implemented yet.")
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <button className="back-button" onClick={onEndCall} aria-label="End chat">
          <ArrowLeft size={24} />
        </button>
        <div className="chat-contact-info">
          <div className="chat-doctor-avatar">
            <img src={doctorImage || "/placeholder.svg"} alt={doctorName} />
          </div>
          <div className="chat-contact-details">
            <span className="chat-contact-name">{doctorName}</span>
            <span className="chat-status">{chatEnded ? "Session Ended" : `${isTestMode ? '[TEST] ' : ''}Time Left: ${reverseTimer.formatTime}`}</span>
          </div>
        </div>
      </div>

      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`message ${msg.sender}`}>
            <div className="message-content">{msg.text}</div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {notification.show && (
        <div className="chat-notification">
          <span>{notification.message}</span>
        </div>
      )}

      <div className="chat-input-area">
        <div className="attachment-buttons">
          <button className="attach-button" onClick={handleAttachFile} aria-label="Attach file">
            <Paperclip size={20} />
          </button>
          <button className="attach-button" onClick={handleAttachImage} aria-label="Attach image">
            <ImageIcon size={20} />
          </button>
        </div>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
          placeholder={chatEnded ? "Chat session ended" : "Type a message..."}
          className="chat-input"
          disabled={chatEnded}
        />
        <button 
          onClick={handleSendMessage} 
          className="send-button" 
          aria-label="Send message"
          disabled={chatEnded}
        >
          <MessageSquare size={20} />
        </button>
      </div>
    </div>
  )
}

// Enhanced Countdown Timer Hook
const useCountdownTimer = (targetDateTime) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalSeconds: 0,
    isOverdue: false,
    isStarting: false,
    formattedTime: "",
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date()
      let appointmentTime

      try {
        if (targetDateTime) {
          appointmentTime = new Date(targetDateTime)
        } else {
          appointmentTime = new Date(now.getTime() + 2 * 60 * 60 * 1000 + 30 * 60 * 1000)
        }

        if (isNaN(appointmentTime.getTime())) {
          appointmentTime = new Date(now.getTime() + 2 * 60 * 60 * 1000 + 30 * 60 * 1000)
        }

        const difference = appointmentTime.getTime() - now.getTime()
        const absoluteDifference = Math.abs(difference)
        const isOverdue = difference < 0

        const totalSeconds = Math.floor(absoluteDifference / 1000)
        const days = Math.floor(totalSeconds / (24 * 60 * 60))
        const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60))
        const minutes = Math.floor((totalSeconds % (60 * 60)) / 60)
        const seconds = totalSeconds % 60

        const isStarting = !isOverdue && totalSeconds <= 30

        let formattedTime = ""

        if (totalSeconds === 0) {
          formattedTime = "Starting now..."
        } else if (isOverdue) {
          if (days > 0) {
            formattedTime = `Overdue: ${days}d ${hours}h ${minutes}m ${seconds}s`
          } else if (hours > 0) {
            formattedTime = `Overdue: ${hours}h ${minutes}m ${seconds}s`
          } else if (minutes > 0) {
            formattedTime = `Overdue: ${minutes}m ${seconds}s`
          } else {
            formattedTime = `Overdue: ${seconds}s`
          }
        } else {
          if (days > 0) {
            formattedTime = `${days}d ${hours}h ${minutes}m ${seconds}s`
          } else if (hours > 0) {
            formattedTime = `${hours}h ${minutes}m ${seconds}s`
          } else if (minutes > 0) {
            formattedTime = `${minutes}m ${seconds}s`
          } else {
            formattedTime = `${seconds}s`
          }
        }

        setTimeLeft({
          days,
          hours,
          minutes,
          seconds,
          totalSeconds,
          isOverdue,
          isStarting,
          formattedTime,
        })
      } catch (error) {
        console.error("Error calculating time:", error)
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          totalSeconds: 0,
          isOverdue: false,
          isStarting: false,
          formattedTime: "Time calculation error",
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => {
      clearInterval(timer)
    }
  }, [targetDateTime])

  return timeLeft
}

// VideoCallInterface Component
const VideoCallInterface = ({ onEndCall, doctorName = "Dr.Raj, India", appointmentTimeSlot = "10:00 AM - 11:00 AM" }) => {
  const [isCameraOn, setIsCameraOn] = useState(true)
  const [isMicOn, setIsMicOn] = useState(true)
  const [isDoctorVideoOn, setIsDoctorVideoOn] = useState(true)
  const [isConnecting, setIsConnecting] = useState(true)
  const [mediaError, setMediaError] = useState(null)
  const [stream, setStream] = useState(null)
  const [callEnded, setCallEnded] = useState(false)

  const localVideoRef = useRef(null)
  
  // Enable test mode for demonstration (30 seconds instead of full duration)
  const isTestMode = process.env.NODE_ENV === 'development'
  
  // Calculate appointment duration and setup reverse timer
  const appointmentDuration = calculateAppointmentDuration(appointmentTimeSlot, isTestMode)
  
  const handleCallComplete = useCallback(() => {
    console.log('Video Call: handleCallComplete called')
    setCallEnded(true)
    setTimeout(() => {
      handleEndCall()
    }, 3000) // Show "Time's up" message for 3 seconds before ending
  }, [])
  
  const reverseTimer = useReverseTimer(appointmentDuration, handleCallComplete)

  useEffect(() => {
    let mediaStream = null

    const initializeMedia = async () => {
      try {
        setIsConnecting(true)
        setMediaError(null)

        if (isCameraOn || isMicOn) {
          mediaStream = await navigator.mediaDevices.getUserMedia({
            video: isCameraOn
              ? {
                  width: { ideal: 1280 },
                  height: { ideal: 720 },
                  facingMode: "user",
                }
              : false,
            audio: isMicOn
              ? {
                  echoCancellation: true,
                  noiseSuppression: true,
                  autoGainControl: true,
                }
              : false,
          })

          if (localVideoRef.current) {
            localVideoRef.current.srcObject = mediaStream
          }

          setStream(mediaStream)
        } else {
          if (localVideoRef.current && localVideoRef.current.srcObject) {
            const oldStream = localVideoRef.current.srcObject
            oldStream.getTracks().forEach((track) => track.stop())
            localVideoRef.current.srcObject = null
          }
          setStream(null)
        }

        setIsConnecting(false)
      } catch (error) {
        console.error("Error accessing media devices:", error)
        setMediaError(error.message)
        setIsConnecting(false)

        if (error.name === "NotAllowedError" || error.name === "PermissionDeniedError") {
          setIsCameraOn(false)
          setIsMicOn(false)
        }
      }
    }

    initializeMedia()

    return () => {
      if (mediaStream) {
        mediaStream.getTracks().forEach((track) => track.stop())
      }
    }
  }, [isCameraOn, isMicOn])

  useEffect(() => {
    console.log(`Video Call: Appointment duration set to ${appointmentDuration} seconds (Test mode: ${isTestMode})`)
  }, [appointmentDuration, isTestMode])

  useEffect(() => {
    // Start the reverse timer when video call initializes (after connecting)
    if (!isConnecting && !callEnded) {
      console.log('Video Call: Starting reverse timer')
      reverseTimer.start()
    }
    
    return () => {
      reverseTimer.stop()
    }
  }, [isConnecting, callEnded])

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`
  }

  const toggleCamera = () => {
    setIsCameraOn(!isCameraOn)
  }

  const toggleMicrophone = () => {
    setIsMicOn(!isMicOn)

    if (stream) {
      const audioTracks = stream.getAudioTracks()
      audioTracks.forEach((track) => {
        track.enabled = !isMicOn
      })
    }
  }

  const toggleDoctorVideo = () => {
    setIsDoctorVideoOn(!isDoctorVideoOn)
  }

  const handleEndCall = () => {
    reverseTimer.stop()
    if (stream) {
      stream.getTracks().forEach((track) => track.stop())
    }
    if (localVideoRef.current && localVideoRef.current.srcObject) {
      const currentStream = localVideoRef.current.srcObject
      currentStream.getTracks().forEach((track) => track.stop())
      localVideoRef.current.srcObject = null
    }
    onEndCall()
  }

  return (
    <div className="whatsapp-video-call">
      {/* WhatsApp-style Status Bar */}
      <div className="whatsapp-status-bar">
        <div className="status-left">
          <span className="carrier">Carrier</span>
          <span className="signal-dots">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </span>
        </div>
        <div className="status-center">
          <span className="time">{new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
        </div>
        <div className="status-right">
          <span className="battery-percentage">100%</span>
          <div className="battery-icon">
            <div className="battery-fill"></div>
          </div>
        </div>
      </div>

      {/* WhatsApp-style Header */}
      <div className="whatsapp-call-header">
        <button className="whatsapp-back-btn" onClick={handleEndCall}>
          <ArrowLeft size={24} />
        </button>
        <div className="whatsapp-call-info">
          <h3 className="caller-name">{doctorName}</h3>
          <div className="call-timer">
            {callEnded ? "Call ended" : `${isTestMode ? '[TEST] ' : ''}${reverseTimer.formatTime}`}
          </div>
        </div>
        <button className="whatsapp-more-options">
          <div className="dots">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
        </button>
      </div>

      {/* Connection States */}
      {isConnecting && (
        <div className="whatsapp-connecting">
          <div className="connecting-content">
            <div className="pulse-ring"></div>
            <div className="connecting-text">Connecting...</div>
          </div>
        </div>
      )}

      {mediaError && (
        <div className="whatsapp-error">
          <div className="error-content">
            <div className="error-icon">⚠️</div>
            <div className="error-text">Camera/Microphone access needed</div>
            <div className="error-subtitle">{mediaError}</div>
          </div>
        </div>
      )}

      {/* Main Video Area */}
      <div className="whatsapp-video-area">
        {isDoctorVideoOn ? (
          <div className="main-video">
            <img
              src="https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg"
              alt={doctorName}
              className="doctor-video"
            />
            {/* Speaking indicator */}
            <div className="speaking-border"></div>
          </div>
        ) : (
          <div className="video-disabled">
            <div className="disabled-avatar">
              <div className="avatar-placeholder">
                {doctorName.split(' ').map(n => n[0]).join('').substring(0, 2)}
              </div>
              <CameraOff size={32} className="camera-off" />
            </div>
            <div className="disabled-text">Camera is off</div>
          </div>
        )}

        {/* Picture-in-Picture Self View */}
        <div className="whatsapp-pip">
          {isCameraOn ? (
            <video 
              ref={localVideoRef} 
              autoPlay 
              playsInline 
              muted 
              className="pip-video"
            />
          ) : (
            <div className="pip-disabled">
              <CameraOff size={20} />
            </div>
          )}
          {/* Mic muted indicator */}
          {!isMicOn && (
            <div className="pip-muted">
              <MicOff size={16} />
            </div>
          )}
        </div>
      </div>

      {/* WhatsApp-style Control Bar */}
      <div className="whatsapp-controls">
        <div className="controls-container">
          {/* Camera Toggle */}
          <button 
            className={`whatsapp-control-btn ${!isCameraOn ? 'disabled' : ''}`}
            onClick={toggleCamera}
          >
            {isCameraOn ? <Video size={28} /> : <VideoOff size={28} />}
          </button>

          {/* Mic Toggle */}
          <button 
            className={`whatsapp-control-btn ${!isMicOn ? 'disabled' : ''}`}
            onClick={toggleMicrophone}
          >
            {isMicOn ? <Mic size={28} /> : <MicOff size={28} />}
          </button>

          {/* End Call */}
          <button 
            className="whatsapp-end-call"
            onClick={handleEndCall}
          >
            <PhoneOff size={28} />
          </button>

          {/* Speaker Toggle */}
          <button 
            className={`whatsapp-control-btn ${!isDoctorVideoOn ? 'disabled' : ''}`}
            onClick={toggleDoctorVideo}
          >
            {isDoctorVideoOn ? <Volume2 size={28} /> : <VolumeX size={28} />}
          </button>
        </div>
      </div>
    </div>
  )
}

// AppointmentDetails Component
const AppointmentDetails = ({
  appointment,
  onBack,
  onCancel,
  selectedCommunicationMode,
  setSelectedCommunicationMode,
}) => {
  const [selectedMode, setSelectedMode] = useState(selectedCommunicationMode || "video")
  const [showNotification, setShowNotification] = useState(false)
  const [notificationMessage, setNotificationMessage] = useState("")
  const [isInVideoCall, setIsInVideoCall] = useState(false)
  const [isInAudioCall, setIsInAudioCall] = useState(false)
  const [isInChat, setIsInChat] = useState(false)

  useEffect(() => {
    // Update local state if prop changes (e.g., from AppointmentPage)
    if (selectedCommunicationMode && selectedCommunicationMode !== selectedMode) {
      setSelectedMode(selectedCommunicationMode)
    }
  }, [selectedCommunicationMode])

  const defaultAppointment = {
    id: 1,
    doctorName: "Dr. Nabneet Dash",
    date: "Tuesday, 4:00pm",
    time: "9:00 - 1:00",
    appointmentDateTime: new Date(Date.now() + 2 * 60 * 60 * 1000 + 30 * 60 * 1000).toISOString(),
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=120&h=120&fit=crop&crop=face",
    status: "confirmed",
    type: "Dental Consultation",
    hospital: "PURNIMA DENTAL CLINIC",
    experience: "10 Years",
    visit: "Morning",
    patient: {
      name: "GordXRohit",
      id: "UJUR6754",
      dob: "2-02-2002",
      height: "185cm",
      gender: "Male",
      bloodGroup: "B+",
    },
  }

  const appointmentData = appointment || defaultAppointment
  const timeLeft = useCountdownTimer(appointmentData.appointmentDateTime)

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
        return "Confirmed"
    }
  }

  const handleVideoCall = () => {
    setSelectedMode("video")
    if (setSelectedCommunicationMode) setSelectedCommunicationMode("video")
    setNotificationMessage("Initializing video call...")
    setShowNotification(true)
    setTimeout(() => {
      setShowNotification(false)
      setIsInVideoCall(true)
      setIsInAudioCall(false)
      setIsInChat(false)
    }, 2000)
  }

  const handleAudioCall = () => {
    setSelectedMode("audio")
    if (setSelectedCommunicationMode) setSelectedCommunicationMode("audio")
    setNotificationMessage("Initializing audio call...")
    setShowNotification(true)
    setTimeout(() => {
      setShowNotification(false)
      setIsInAudioCall(true)
      setIsInVideoCall(false)
      setIsInChat(false)
    }, 2000)
  }

  const handleChat = () => {
    setSelectedMode("chat")
    if (setSelectedCommunicationMode) setSelectedCommunicationMode("chat")
    setNotificationMessage("Initializing chat...")
    setShowNotification(true)
    setTimeout(() => {
      setShowNotification(false)
      setIsInChat(true)
      setIsInVideoCall(false)
      setIsInAudioCall(false)
    }, 2000)
  }

  const handleEndCall = () => {
    setIsInVideoCall(false)
    setIsInAudioCall(false)
    setIsInChat(false)
    // Optionally reset selectedMode or keep it as the last used
    // setSelectedMode(null);
  }

  const renderCountdownDisplay = () => {
    // Check if appointment is completed or from history
    if (appointmentData.status === "completed" || appointmentData.status === "cancelled") {
      return (
        <div className="countdown-display">
          <div className="countdown-status">
            <div className="status-text completed">
              {appointmentData.status === "completed" ? "Appointment Already Completed" : "Appointment Cancelled"}
            </div>
            <div className="status-subtitle">
              {appointmentData.status === "completed" 
                ? "This appointment has been successfully completed" 
                : "This appointment was cancelled"}
            </div>
          </div>
        </div>
      )
    }

    const getStatusClass = () => {
      if (timeLeft.isStarting) return "starting"
      if (timeLeft.isOverdue) return "overdue"
      return "countdown"
    }

    const getStatusMessage = () => {
      if (timeLeft.isStarting) return "Your appointment is starting now!"
      if (timeLeft.isOverdue) return "Your appointment time has passed"
      return "Until your scheduled appointment"
    }

    const timeUnits = []

    // Remove day count - skip days display
    if (timeLeft.hours > 0) {
      timeUnits.push({ value: timeLeft.hours, label: "Hours" })
    }
    if (timeLeft.minutes > 0 || timeLeft.hours > 0) {
      timeUnits.push({ value: timeLeft.minutes, label: "Minutes" })
    }
    timeUnits.push({ value: timeLeft.seconds, label: "Seconds" })

    return (
      <div className="countdown-display">
        <div className="time-units-grid">
          {timeUnits.map((unit, index) => (
            <div key={unit.label} className="time-unit">
              <div className={`time-number ${getStatusClass()}`}>{unit.value.toString().padStart(2, "0")}</div>
              <div className="time-label">{unit.label}</div>
            </div>
          ))}
        </div>

        <div className="countdown-status">
          <div className={`status-text ${getStatusClass()}`}>{timeLeft.formattedTime}</div>
          <div className="status-subtitle">{getStatusMessage()}</div>
        </div>
      </div>
    )
  }

  if (isInVideoCall) {
    return <VideoCallInterface 
      onEndCall={handleEndCall} 
      doctorName={appointmentData.doctorName} 
      appointmentTimeSlot={appointmentData.time}
    />
  } else if (isInAudioCall) {
    return (
      <AudioCallInterface
        onEndCall={handleEndCall}
        doctorName={appointmentData.doctorName}
        doctorImage={appointmentData.image}
        appointmentTimeSlot={appointmentData.time}
      />
    )
  } else if (isInChat) {
    return (
      <ChatInterface
        onEndCall={handleEndCall}
        doctorName={appointmentData.doctorName}
        doctorImage={appointmentData.image}
        appointmentTimeSlot={appointmentData.time}
      />
    )
  }

  return (
    <div className="appointment-details-container">
      
      <div className="status-bar">
        <div className="time">{new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>
        <div className="status-icons">
          <div className="signal-icon"></div>
          <div className="wifi-icon"></div>
          <div className="battery-icon"></div>
        </div>
      </div>

      <div className="details-header">
        <button className="back-button" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h1 className="details-title">Appointment Details</h1>
      </div>

      <div className="details-content">
        <div className="doctor-card">
          <div className="status-badge-container">
            <span className={`status-badge status-${appointmentData.status}`}>
              {getStatusText(appointmentData.status)}
            </span>
          </div>

          <div className="doctor-info-section">
            <div className="doctor-image-large">
              <img src={appointmentData.image || "/placeholder.svg"} alt={appointmentData.doctorName} />
            </div>

            <div className="doctor-details">
              <h2 className="doctor-name-large">{appointmentData.doctorName}</h2>

              <div className="doctor-meta">
                <div className="meta-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12,6 12,12 16,14" />
                  </svg>
                  <span>{appointmentData.date}</span>
                </div>

                <div className="meta-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                  <span>Experience: {appointmentData.experience}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="info-section">
          <h3 className="section-title">Visit Time</h3>
          <div className="info-grid">
            {[
              { label: "Hospital", value: appointmentData.hospital },
              { label: "Day", value: appointmentData.date },
              { label: "Visit", value: appointmentData.visit },
              { label: "Time", value: appointmentData.time },
            ].map((item, index) => (
              <div key={index} className="info-row">
                <span className="info-label">{item.label}:</span>
                <span className="info-value">{item.value}</span>
              </div>
            ))}
          </div>

          <div className="timer-section">
            <div className="timer-header">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="timer-icon"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12,6 12,12 16,14" />
              </svg>
              <span className="timer-title">Time to Appointment</span>
            </div>

            {renderCountdownDisplay()}
          </div>

          {/* Hide communication section for completed/cancelled appointments */}
          {appointmentData.status !== "completed" && appointmentData.status !== "cancelled" && (
            <div className="communication-section">
              <h4 className="communication-title">Select Communication Mode</h4>
              <p className="communication-subtitle">Choose your preferred mode for the appointment session</p>

              {showNotification && (
                <div className="notification">
                  <div className="notification-content">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="notification-icon"
                    >
                      <path d="M9 12l2 2 4-4" />
                      <circle cx="12" cy="12" r="9" />
                    </svg>
                    <span>{notificationMessage}</span>
                  </div>
                </div>
              )}

              <div className="communication-buttons">
                {selectedMode === "audio" && (
                  <button
                    className="comm-button audio-button active"
                    onClick={handleAudioCall}
                    title="Audio call selected"
                  >
                    <Phone size={24} />
                    <span className="mode-label">Audio</span>
                    <div className="selected-indicator">Selected</div>
                  </button>
                )}

                {selectedMode === "video" && (
                  <button
                    className="comm-button video-button active"
                    onClick={handleVideoCall}
                    title="Video call selected"
                  >
                    <Video size={24} />
                    <span className="mode-label">Video</span>
                    <div className="selected-indicator">Selected</div>
                  </button>
                )}

                {selectedMode === "chat" && (
                  <button
                    className="comm-button chat-button active"
                    onClick={handleChat}
                    title="Chat selected"
                  >
                    <MessageSquare size={24} />
                    <span className="mode-label">Chat</span>
                    <div className="selected-indicator">Selected</div>
                  </button>
                )}
              </div>

              <div className="appointment-mode-notice">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                <span>
                  This appointment is scheduled for {appointmentData.preferredCommunication || "video"} consultation
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="info-section">
          <h3 className="section-title">Patient Information</h3>
          <div className="patient-grid">
            {[
              { label: "Name", value: appointmentData.patient.name },
              { label: "ID", value: appointmentData.patient.id },
              { label: "DOB", value: appointmentData.patient.dob },
              { label: "Height", value: appointmentData.patient.height },
              { label: "Gender", value: appointmentData.patient.gender },
              { label: "Blood Group", value: appointmentData.patient.bloodGroup },
            ].map((item, index) => (
              <div key={index} className="patient-item">
                <span className="patient-label">{item.label}</span>
                <span className="patient-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {onCancel && appointmentData.status !== "completed" && appointmentData.status !== "cancelled" && (
          <button className="cancel-button" onClick={onCancel}>
            Cancel Appointment
          </button>
        )}
      </div>
    </div>
  )
}

export default AppointmentDetails

'use client';

import { useState } from 'react';
import './CommunicationHistory.css';

const CommunicationHistory = ({ type, onClose }) => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  // Sample communication history data
  const communicationData = {
    video: [
      {
        id: 1,
        doctor: 'Dr.Amir',
        image:
          'https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg',
        date: 'Today',
        time: '2:30 PM',
        duration: '15 min',
        status: 'completed',
        notes: 'Discussed treatment plan and medication adjustments',
      },
      {
        id: 2,
        doctor: 'Dr.Sarah',
        image:
          'https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg',
        date: 'Yesterday',
        time: '10:15 AM',
        duration: '22 min',
        status: 'completed',
        notes: 'Follow-up consultation for blood test results',
      },
      {
        id: 3,
        doctor: 'Dr.Michael',
        image:
          'https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg',
        date: 'May 24, 2025',
        time: '4:45 PM',
        duration: '18 min',
        status: 'completed',
        notes: 'Initial consultation and diagnosis discussion',
      },
      {
        id: 4,
        doctor: 'Dr.Amir',
        image:
          'https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg',
        date: 'May 22, 2025',
        time: '11:30 AM',
        duration: '12 min',
        status: 'missed',
        notes: 'Patient did not join the call',
      },
    ],
    audio: [
      {
        id: 1,
        doctor: 'Dr.Sarah',
        image:
          'https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg',
        date: 'Today',
        time: '9:15 AM',
        duration: '8 min',
        status: 'completed',
        notes: 'Quick check-in about medication side effects',
      },
      {
        id: 2,
        doctor: 'Dr.Amir',
        image:
          'https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg',
        date: 'Yesterday',
        time: '3:20 PM',
        duration: '5 min',
        status: 'completed',
        notes: 'Prescription refill confirmation',
      },
      {
        id: 3,
        doctor: 'Dr.Michael',
        image:
          'https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg',
        date: 'May 23, 2025',
        time: '1:10 PM',
        duration: '11 min',
        status: 'completed',
        notes: 'Lab results discussion and next steps',
      },
      {
        id: 4,
        doctor: 'Dr.Sarah',
        image:
          'https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg',
        date: 'May 21, 2025',
        time: '6:30 PM',
        duration: '0 min',
        status: 'missed',
        notes: 'Call was not answered',
      },
    ],
    chat: [
      {
        id: 1,
        doctor: 'Dr.Amir',
        image:
          'https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg',
        date: 'Today',
        time: '1:45 PM',
        lastMessage: 'Please take the medication with food as discussed',
        unread: 0,
        status: 'active',
      },
      {
        id: 2,
        doctor: 'Dr.Sarah',
        image:
          'https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg',
        date: 'Today',
        time: '11:20 AM',
        lastMessage: 'Your test results look good. See you next week.',
        unread: 2,
        status: 'active',
      },
      {
        id: 3,
        doctor: 'Dr.Michael',
        image:
          'https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg',
        date: 'Yesterday',
        time: '4:15 PM',
        lastMessage: 'Thank you for the update. Rest well and stay hydrated.',
        unread: 0,
        status: 'active',
      },
      {
        id: 4,
        doctor: 'Dr.Amir',
        image:
          'https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg',
        date: 'May 24, 2025',
        time: '2:30 PM',
        lastMessage: "I've sent your prescription to the pharmacy",
        unread: 0,
        status: 'archived',
      },
    ],
  };

  const getTypeTitle = () => {
    switch (type) {
      case 'video':
        return 'Video Call History';
      case 'audio':
        return 'Audio Call History';
      case 'chat':
        return 'Chat History';
      default:
        return 'Communication History';
    }
  };

  const getTypeIcon = () => {
    switch (type) {
      case 'video':
        return (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M23 7L16 12L23 17V7Z" />
            <path d="M14 5H3C1.89543 5 1 5.89543 1 7V17C1 18.1046 1.89543 19 3 19H14C15.1046 19 16 18.1046 16 17V7C16 5.89543 15.1046 5 14 5Z" />
          </svg>
        );
      case 'audio':
        return (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M22 16.92V19.92C22 20.4704 21.7893 20.9996 21.4142 21.3747C21.0391 21.7498 20.5099 21.9605 19.96 21.96C16.4289 21.7383 13.0266 20.5756 10.1 18.59C7.37388 16.7737 5.06898 14.4688 3.25 11.74C1.25 8.79 0.0873 5.37 0 1.82C0.00008 1.27107 0.210873 0.743585 0.585048 0.368988C0.959223 -0.00560844 1.48812 -0.215512 2.04 -0.21H5.04C6.0991 -0.224619 6.9855 0.517644 7.11 1.56C7.23 2.84 7.47 4.09 7.83 5.3C8.0205 5.8926 7.90089 6.54344 7.51 7.01L6.09 8.43C7.78 11.2569 10.0831 13.5599 12.91 15.25L14.33 13.83C14.7966 13.4391 15.4474 13.3195 16.04 13.51C17.25 13.87 18.5 14.11 19.78 14.23C20.8371 14.3575 21.5891 15.2693 21.56 16.34L22 16.92Z" />
          </svg>
        );
      case 'chat':
        return (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" />
          </svg>
        );
    }
  };

  const renderHistoryItem = (item) => {
    if (type === 'chat') {
      return (
        <div
          key={item.id}
          className="history-item message-item"
          onClick={() => setSelectedDoctor(item)}
        >
          <div className="doctor-image">
            <img src={item.image || '/placeholder.svg'} alt={item.doctor} />
          </div>
          <div className="history-details">
            <div className="history-header">
              <h4 className="doctor-name">{item.doctor}</h4>
              <span className="history-time">{item.time}</span>
            </div>
            <p className="last-message">{item.lastMessage}</p>
            <span className="history-date">{item.date}</span>
          </div>
          {item.unread > 0 && <div className="unread-badge">{item.unread}</div>}
          <div className="chevron">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M9 18L15 12L9 6" />
            </svg>
          </div>
        </div>
      );
    } else {
      return (
        <div key={item.id} className={`history-item call-item ${item.status}`}>
          <div className="history-icon">{getTypeIcon()}</div>
          <div className="doctor-image">
            <img src={item.image || '/placeholder.svg'} alt={item.doctor} />
          </div>
          <div className="history-details">
            <div className="history-header">
              <h4 className="doctor-name">{item.doctor}</h4>
              <span className="history-time">{item.time}</span>
            </div>
            <div className="call-info">
              <span className="duration">{item.duration}</span>
              <span className={`status ${item.status}`}>
                {item.status === 'completed' ? '✓ Completed' : '✗ Missed'}
              </span>
            </div>
            <p className="notes">{item.notes}</p>
            <span className="history-date">{item.date}</span>
          </div>
        </div>
      );
    }
  };

  if (selectedDoctor && type === 'chat') {
    return (
      <MessageDetail
        doctor={selectedDoctor}
        onBack={() => setSelectedDoctor(null)}
        onClose={onClose}
      />
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content history-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div className="header-with-icon">
            {getTypeIcon()}
            <h3>{getTypeTitle()}</h3>
          </div>
          <button className="close-button" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body">
          <div className="history-list">
            {communicationData[type]?.map(renderHistoryItem)}
          </div>
        </div>
      </div>
    </div>
  );
};

const MessageDetail = ({ doctor, onBack, onClose }) => {
  const [messages] = useState([
    {
      id: 1,
      text: 'Hello, how are you feeling today?',
      sender: 'doctor',
      time: '10:30 AM',
    },
    {
      id: 2,
      text: "I'm feeling much better, thank you!",
      sender: 'user',
      time: '10:32 AM',
    },
    {
      id: 3,
      text: "That's great to hear. Are you taking your medication as prescribed?",
      sender: 'doctor',
      time: '10:33 AM',
    },
    {
      id: 4,
      text: "Yes, I'm taking it twice daily with meals",
      sender: 'user',
      time: '10:35 AM',
    },
    {
      id: 5,
      text: 'Perfect! Please continue with the same routine.',
      sender: 'doctor',
      time: '10:36 AM',
    },
    { id: 6, text: doctor.lastMessage, sender: 'doctor', time: doctor.time },
  ]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content message-detail"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div className="header-with-back">
            <button className="back-button" onClick={onBack}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M15 18L9 12L15 6" />
              </svg>
            </button>
            <div className="doctor-info">
              <img
                src={doctor.image || '/placeholder.svg'}
                alt={doctor.doctor}
                className="header-doctor-image"
              />
              <h3>{doctor.doctor}</h3>
            </div>
          </div>
          <button className="close-button" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body message-body">
          <div className="messages-container">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`message ${
                  message.sender === 'doctor' ? 'received' : 'sent'
                }`}
              >
                <div className="message-content">{message.text}</div>
                <div className="message-time">{message.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunicationHistory;
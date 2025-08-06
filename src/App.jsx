import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
// import './App.css';

// ------------------homepage------------------------------
import HealthcareApp from './Component/HomePage/index.jsx';

//--------------------------- for Bottom-Nav//---------------------------
// import MedicalServicesApp from './component/BottomNavSection/service.jsx';

// ----------Doctors-Profile---------------------------//

// import DoctorProfile from './component/Doctors-profile/index.jsx';

// ----------------- Booking-Appointment-Page-------------------------------//

// import DoctorAppointment from './component/Booking-ApppointmentPage/index.jsx';

// -------------------Final-Boking-------------------------//

// import MyBookingPage from './component/Final-Booking/index.jsx';

// ------------------Appointment History-----------------------//
// import AppointmentsPage from './component/Appointment-History/index.jsx';

// --------------------ChatInterface------------------------------------//
// import ChatInterface from './component/Communication/ChatPage.jsx';

// import VideoCall from './component/Communication/video.jsx';

// import AudioCall from './component/Communication/AudioCall.jsx';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app">
      <HealthcareApp />
      {/* <MedicalServicesApp /> */}

      {/* <DoctorProfile /> */}

      {/* <DoctorAppointment /> */}

      {/* <MyBookingPage /> */}

      {/* <AppointmentsPage /> */}

      {/* <ChatInterface /> */}

      {/* <VideoCall /> */}

      {/* <AudioCall /> */}
    </div>
  );
}

export default App;

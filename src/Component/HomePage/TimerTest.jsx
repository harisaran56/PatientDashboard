import React, { useState } from 'react'

// Test component to verify reverse timer functionality
const TimerTest = () => {
  const [testResults, setTestResults] = useState([])
  const [isRunning, setIsRunning] = useState(false)

  const addResult = (test, result) => {
    setTestResults(prev => [...prev, { test, result, timestamp: new Date().toLocaleTimeString() }])
  }

  const testCalculateAppointmentDuration = () => {
    // Import the function (you'd need to export it from AppointmentDetails.jsx)
    const calculateAppointmentDuration = (timeSlot, testMode = false) => {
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

    // Test cases
    const tests = [
      { input: "9:00 AM - 10:00 AM", expected: 3600 },
      { input: "10:30 AM - 12:00 PM", expected: 5400 },
      { input: "2:00 PM - 3:30 PM", expected: 5400 },
      { input: "11:30 PM - 12:30 AM", expected: 3600 }, // Cross midnight
      { input: "invalid", expected: 3600 }, // Default case
    ]

    tests.forEach(({ input, expected }) => {
      const result = calculateAppointmentDuration(input)
      const passed = result === expected
      addResult(`Duration: ${input}`, `Expected: ${expected}s, Got: ${result}s - ${passed ? 'PASS' : 'FAIL'}`)
    })

    // Test mode
    const testModeResult = calculateAppointmentDuration("9:00 AM - 10:00 AM", true)
    addResult("Test Mode", `Expected: 10s, Got: ${testModeResult}s - ${testModeResult === 10 ? 'PASS' : 'FAIL'}`)
  }

  const testTimer = () => {
    setIsRunning(true)
    addResult("Timer Test", "Starting 5-second countdown...")
    
    let count = 5
    const interval = setInterval(() => {
      if (count > 0) {
        addResult("Countdown", `${count} seconds remaining`)
        count--
      } else {
        addResult("Countdown", "Timer completed! ✅")
        clearInterval(interval)
        setIsRunning(false)
      }
    }, 1000)
  }

  const clearResults = () => {
    setTestResults([])
  }

  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'monospace', 
      maxWidth: '600px',
      margin: '0 auto',
      backgroundColor: '#f5f5f5',
      borderRadius: '8px'
    }}>
      <h2>Reverse Timer Test Suite</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={testCalculateAppointmentDuration}
          style={{ 
            marginRight: '10px', 
            padding: '10px 20px',
            backgroundColor: '#051758',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Test Duration Calculation
        </button>
        
        <button 
          onClick={testTimer}
          disabled={isRunning}
          style={{ 
            marginRight: '10px', 
            padding: '10px 20px',
            backgroundColor: isRunning ? '#ccc' : '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: isRunning ? 'not-allowed' : 'pointer'
          }}
        >
          {isRunning ? 'Running...' : 'Test 5s Timer'}
        </button>
        
        <button 
          onClick={clearResults}
          style={{ 
            padding: '10px 20px',
            backgroundColor: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Clear Results
        </button>
      </div>

      <div style={{ 
        backgroundColor: 'white', 
        padding: '15px', 
        borderRadius: '4px',
        maxHeight: '400px',
        overflowY: 'auto'
      }}>
        <h3>Test Results:</h3>
        {testResults.length === 0 ? (
          <p style={{ color: '#666' }}>No tests run yet. Click a test button above.</p>
        ) : (
          testResults.map((result, index) => (
            <div key={index} style={{ 
              marginBottom: '8px', 
              padding: '8px',
              backgroundColor: result.result.includes('PASS') ? '#dcfce7' : 
                              result.result.includes('FAIL') ? '#fecaca' : '#f3f4f6',
              borderRadius: '4px',
              borderLeft: `4px solid ${result.result.includes('PASS') ? '#10b981' : 
                                    result.result.includes('FAIL') ? '#ef4444' : '#6b7280'}`
            }}>
              <strong>[{result.timestamp}] {result.test}:</strong> {result.result}
            </div>
          ))
        )}
      </div>

      <div style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
        <h4>How to test the full reverse timer:</h4>
        <ol>
          <li>Go to an appointment details page</li>
          <li>Click on Audio, Video, or Chat communication</li>
          <li>In development mode, timer will run for 30 seconds</li>
          <li>Watch the console for debug logs</li>
          <li>Timer should automatically end the session when time expires</li>
        </ol>
      </div>
    </div>
  )
}

export default TimerTest
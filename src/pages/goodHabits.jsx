import { useState, useEffect } from "react"
import Navigation from "../components/Navigation.jsx"
import "../styles/custom-styles.css"

export default function goodHabits() {
  const [isListening, setIsListening] = useState(false)
  const [checkedHabits, setCheckedHabits] = useState([])
  const [currentTip, setCurrentTip] = useState(0)

  const habits = [
    {
      title: "Create a Reading Corner",
      description: "Set up a cozy, quiet space just for reading with good lighting and comfortable seating",
      icon: "🛋️",
      tips: [
        "Add soft pillows and blankets",
        "Good lighting is important",
        "Keep books within reach",
        "Make it your special space",
      ],
    },
    {
      title: "Set a Daily Reading Time",
      description: "Choose the same time each day for reading - maybe before bed or after school",
      icon: "⏰",
      tips: ["Start with 15-20 minutes", "Same time every day", "Turn off distractions", "Make it a routine"],
    },
    {
      title: "Keep a Reading Journal",
      description: "Write down your favorite parts, characters, and what you learned from each book",
      icon: "📝",
      tips: ["Draw pictures of characters", "Write favorite quotes", "Rate each book", "Share with friends"],
    },
    {
      title: "Read Different Types of Books",
      description: "Try adventure, mystery, science, fantasy - variety keeps reading exciting!",
      icon: "📚",
      tips: [
        "Try a new genre monthly",
        "Ask friends for recommendations",
        "Visit the library regularly",
        "Don't be afraid to try new things",
      ],
    },
    {
      title: "Read Before Bed",
      description: "Reading before sleep helps you relax and have better dreams",
      icon: "🌙",
      tips: [
        "Choose calm, happy stories",
        "Read for 15-30 minutes",
        "Keep books by your bed",
        "Dim the lights gradually",
      ],
    },
    {
      title: "Share Stories with Others",
      description: "Talk about your favorite books with family and friends",
      icon: "👥",
      tips: [
        "Tell family about your books",
        "Join a reading club",
        "Recommend books to friends",
        "Act out favorite scenes",
      ],
    },
  ]

  const dailyTips = [
    "Start your day by reading for 10 minutes - it wakes up your brain!",
    "Keep a book in your backpack for free time at school",
    "Read signs, menus, and labels around you - it all counts!",
    "Listen to audiobooks while doing chores or traveling",
    "Set reading goals and celebrate when you reach them!",
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % dailyTips.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [dailyTips.length])

  const speakText = (text) => {
    if ("speechSynthesis" in window) {
      setIsListening(true)
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.8
      utterance.pitch = 1.2
      utterance.onend = () => setIsListening(false)
      speechSynthesis.speak(utterance)
    }
  }

  const toggleHabit = (index) => {
    setCheckedHabits((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    )
  }

  return (
    <div className="good-habits-page">
      <Navigation currentPage="good-habits" />

      <header className="page-header good-habits-header">
        <h1 className="page-title">Build Amazing Reading Habits</h1>
        <p className="page-subtitle">
          Learn how to make reading a fun daily adventure that will transform your life!
        </p>
        <div className="button-center">
          <button
            className="sound-button"
            onClick={() =>
              speakText(
                "Build Amazing Reading Habits. Learn how to make reading a fun daily adventure that will transform your life!"
              )
            }
          >
            <div className="sound-icon">🔊</div>
          </button>
        </div>
      </header>

      <section className="daily-tips-section">
        <h2 className="section-title">💡 Daily Reading Tip</h2>
        <div className="tip-carousel">
          <div className="tip-card animated-card">
            <div className="tip-icon">🌟</div>
            <p className="tip-text">{dailyTips[currentTip]}</p>
            <div className="button-center">
              <button
                className="sound-button"
                onClick={() => speakText(dailyTips[currentTip])}
              >
                <div className="sound-icon">🔊</div>
              </button>
            </div>
          </div>
          <div className="tip-indicators">
            {dailyTips.map((_, index) => (
              <div
                key={index}
                className={`tip-dot ${index === currentTip ? "active" : ""}`}
                onClick={() => setCurrentTip(index)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="habits-checklist-section">
        <h2 className="section-title">📋 Reading Habits Checklist</h2>
        <p className="checklist-subtitle">Check off the habits you want to try!</p>

        <div className="habits-grid">
          {habits.map((habit, index) => (
            <div
              key={index}
              className={`habit-card animated-card ${
                checkedHabits.includes(index) ? "checked" : ""
              }`}
              onClick={() => toggleHabit(index)}
            >
              <div className="habit-header">
                <div className="habit-icon">{habit.icon}</div>
                <div className="habit-checkbox">
                  {checkedHabits.includes(index) ? "✅" : "☐"}
                </div>
              </div>

              <h3 className="habit-title">{habit.title}</h3>
              <p className="habit-description">{habit.description}</p>

              <div className="habit-tips">
                <h4>Quick Tips:</h4>
                <ul>
                  {habit.tips.map((tip, tipIndex) => (
                    <li key={tipIndex}>{tip}</li>
                  ))}
                </ul>
              </div>

              <div className="button-center">
                <button
                  className="sound-button"
                  onClick={(e) => {
                    e.stopPropagation()
                    speakText(
                      `${habit.title}. ${habit.description}. Tips: ${habit.tips.join(". ")}`
                    )
                  }}
                >
                  <div className="sound-icon">🔊</div>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="progress-section">
          <h3>
            Your Progress: {checkedHabits.length} out of {habits.length} habits
            selected!
          </h3>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${(checkedHabits.length / habits.length) * 100}%`,
              }}
            />
          </div>
          {checkedHabits.length === habits.length && (
            <div className="celebration">
              🎉 Awesome! You're ready to become a reading superstar! 🎉
            </div>
          )}
        </div>
      </section>

      <section className="schedule-builder-section">
        <h2 className="section-title">📅 Build Your Reading Schedule</h2>
        <div className="schedule-container">
          <div className="schedule-card animated-card">
            <h3>Morning Reader 🌅</h3>
            <div className="schedule-time">7:00 AM - 7:20 AM</div>
            <p>
              Start your day with an adventure! Read during breakfast or right
              after waking up.
            </p>
            <div className="schedule-benefits">
              <span className="benefit">✨ Energizes your brain</span>
              <span className="benefit">🎯 Improves focus for school</span>
            </div>
            <div className="button-center">
              <button
                className="sound-button"
                onClick={() =>
                  speakText(
                    "Morning Reader schedule: 7 AM to 7:20 AM. Start your day with an adventure! Read during breakfast or right after waking up. This energizes your brain and improves focus for school."
                  )
                }
              >
                <div className="sound-icon">🔊</div>
              </button>
            </div>
          </div>

          <div className="schedule-card animated-card">
            <h3>After School Reader 📚</h3>
            <div className="schedule-time">4:00 PM - 4:30 PM</div>
            <p>
              Unwind after school with a good book. Perfect for relaxing and
              transitioning to home time.
            </p>
            <div className="schedule-benefits">
              <span className="benefit">😌 Reduces stress</span>
              <span className="benefit">🧠 Processes the day</span>
            </div>
            <div className="button-center">
              <button
                className="sound-button"
                onClick={() =>
                  speakText(
                    "After School Reader schedule: 4 PM to 4:30 PM. Unwind after school with a good book. Perfect for relaxing and transitioning to home time. This reduces stress and helps process the day."
                  )
                }
              >
                <div className="sound-icon">🔊</div>
              </button>
            </div>
          </div>

          <div className="schedule-card animated-card">
            <h3>Bedtime Reader 🌙</h3>
            <div className="schedule-time">8:00 PM - 8:30 PM</div>
            <p>
              End your day peacefully with calming stories. Great for better
              sleep and sweet dreams!
            </p>
            <div className="schedule-benefits">
              <span className="benefit">💤 Better sleep</span>
              <span className="benefit">🌈 Pleasant dreams</span>
            </div>
            <div className="button-center">
              <button
                className="sound-button"
                onClick={() =>
                  speakText(
                    "Bedtime Reader schedule: 8 PM to 8:30 PM. End your day peacefully with calming stories. Great for better sleep and sweet dreams!"
                  )
                }
              >
                <div className="sound-icon">🔊</div>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="habit-tracker-section">
        <h2 className="section-title">📊 Weekly Reading Tracker</h2>
        <div className="tracker-container">
          <div className="tracker-week">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
              (day, index) => (
                <div key={index} className="tracker-day">
                  <div className="day-label">{day}</div>
                  <div className="day-circle">
                    <span className="day-emoji">📖</span>
                  </div>
                  <div className="day-status">Ready!</div>
                </div>
              )
            )}
          </div>
          <div className="tracker-instructions">
            <p>🎯 Goal: Read for 20 minutes each day</p>
            <p>🏆 Reward: After 7 days, treat yourself to a new book!</p>
            <div className="button-center">
              <button
                className="sound-button"
                onClick={() =>
                  speakText(
                    "Weekly Reading Tracker. Goal: Read for 20 minutes each day. Reward: After 7 days, treat yourself to a new book!"
                  )
                }
              >
                <div className="sound-icon">🔊</div>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

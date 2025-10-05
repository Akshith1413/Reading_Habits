import { useState } from "react"
import Navigation from "../components/Navigation"
import "../styles/custom-styles.css"

export default function InfoPage() {
  const [isListening, setIsListening] = useState(false)
  const [activeTab, setActiveTab] = useState(0)

  const tabs = [
    {
      title: "What is Reading?",
      icon: "📖",
      content: {
        main: "Reading is like having a superpower! It's when we look at words and pictures in books and understand the amazing stories and information they tell us.",
        points: [
          "Reading helps our brain grow stronger every day",
          "Books can take us anywhere in the world - or even to other planets!",
          "Every word we read makes us smarter and more creative",
          "Reading is like exercise for our mind",
        ],
      },
    },
    {
      title: "Why Read Daily?",
      icon: "⭐",
      content: {
        main: "Reading every day is like brushing your teeth - it keeps your brain healthy and strong! Just like how we eat healthy food every day, our brain needs daily reading to grow.",
        points: [
          "Daily reading builds a habit that lasts forever",
          "Your vocabulary grows by 1000+ words each year",
          "Reading every day improves memory and concentration",
          "It reduces stress and helps you sleep better",
        ],
      },
    },
    {
      title: "Types of Books",
      icon: "📚",
      content: {
        main: "There are so many different types of books to explore! Each type of book gives your brain different kinds of exercise and fun.",
        points: [
          "Adventure books: Go on exciting journeys with brave heroes",
          "Science books: Discover how the world works around us",
          "Fantasy books: Meet magical creatures and wizards",
          "Biography books: Learn about amazing real people",
        ],
      },
    },
    {
      title: "Reading Science",
      icon: "🧠",
      content: {
        main: "Scientists have discovered that reading actually changes your brain! When you read, different parts of your brain work together like a team.",
        points: [
          "Reading creates new connections in your brain",
          "It improves both left and right brain development",
          "Reading increases empathy and understanding of others",
          "It strengthens memory and analytical thinking skills",
        ],
      },
    },
  ]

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

  return (
    <div className="info-page">
      <Navigation currentPage="info" />

      <div className="page-content">
        <header className="info-header">
          <h1 className="info-title">Learn About Reading</h1>
          <p className="info-subtitle">Discover amazing facts about books and reading!</p>
          <div className="button-center">
            <button
              className={`sound-button ${isListening ? "listening" : ""}`}
              onClick={() => speakText("Learn About Reading. Discover amazing facts about books and reading!")}
            >
              <span className="sound-icon">🔊</span>
            </button>
          </div>
        </header>

        <section className="info-tabs-section">
          <div className="tab-navigation">
            {tabs.map((tab, index) => (
              <button
                key={index}
                className={`info-tab-button ${index === activeTab ? "active" : ""}`}
                onClick={() => setActiveTab(index)}
              >
                <span className="tab-icon">{tab.icon}</span>
                <span className="tab-title">{tab.title}</span>
              </button>
            ))}
          </div>

          <div className="tab-content-area">
            {tabs.map((tab, index) => (
              <div key={index} className={`info-tab-panel ${index === activeTab ? "active" : ""}`}>
                <div className="panel-header">
                  <h2 className="panel-title">{tab.title}</h2>
                  <div className="button-center">
                    <button
                      className={`sound-button ${isListening ? "listening" : ""}`}
                      onClick={() => speakText(`${tab.title}. ${tab.content.main}`)}
                    >
                      <span className="sound-icon">🔊</span>
                    </button>
                  </div>
                </div>

                <div className="panel-content">
                  <p className="main-description">{tab.content.main}</p>

                  <div className="info-points-grid">
                    {tab.content.points.map((point, pointIndex) => (
                      <div key={pointIndex} className="info-point-card">
                        <div className="point-icon">✨</div>
                        <div className="point-text">
                          <p>{point}</p>
                          <button
                            className={`sound-button small ${isListening ? "listening" : ""}`}
                            onClick={() => speakText(point)}
                          >
                            <span className="sound-icon">🔊</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="interactive-section">
          <h2 className="section-title">Fun Learning Activities</h2>
          <div className="activities-container">
            <div className="activity-card quiz-card">
              <div className="activity-header">
                <div className="activity-icon">🎯</div>
                <h3>Reading Quiz</h3>
              </div>
              <p>Test your knowledge about reading with fun questions!</p>
              <div className="quiz-container">
                <div className="quiz-question">
                  <p>
                    <strong>Q:</strong> How many minutes should kids read daily?
                  </p>
                  <div className="quiz-options">
                    <button className="quiz-option">A) 5 minutes</button>
                    <button className="quiz-option correct">B) 20-30 minutes</button>
                    <button className="quiz-option">C) 2 hours</button>
                  </div>
                </div>
              </div>
              <div className="button-center">
                <button
                  className={`sound-button ${isListening ? "listening" : ""}`}
                  onClick={() =>
                    speakText(
                      "Take our fun reading quiz! How many minutes should kids read daily? The answer is 20 to 30 minutes!",
                    )
                  }
                >
                  <span className="sound-icon">🔊</span>
                </button>
              </div>
            </div>

            <div className="activity-card timeline-card">
              <div className="activity-header">
                <div className="activity-icon">🎨</div>
                <h3>Reading Timeline</h3>
              </div>
              <p>See how reading skills develop as you grow!</p>
              <div className="reading-timeline">
                <div className="timeline-item">
                  <div className="timeline-age">Age 3-4</div>
                  <div className="timeline-content">Love for pictures and stories</div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-age">Age 5-6</div>
                  <div className="timeline-content">Learning letters and sounds</div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-age">Age 7-8</div>
                  <div className="timeline-content">Reading simple books alone</div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-age">Age 9+</div>
                  <div className="timeline-content">Exploring different genres</div>
                </div>
              </div>
              <div className="button-center">
                <button
                  className={`sound-button ${isListening ? "listening" : ""}`}
                  onClick={() =>
                    speakText(
                      "Reading skills develop as you grow! At age 3 to 4, you love pictures and stories. At 5 to 6, you learn letters and sounds. At 7 to 8, you read simple books alone. At age 9 and up, you explore different genres!",
                    )
                  }
                >
                  <span className="sound-icon">🔊</span>
                </button>
              </div>
            </div>

            <div className="activity-card world-card">
              <div className="activity-header">
                <div className="activity-icon">🌍</div>
                <h3>Reading Around the World</h3>
              </div>
              <p>Discover how kids in different countries love reading!</p>
              <div className="world-facts-grid">
                <div className="world-fact">
                  <span className="country-flag">🇯🇵</span>
                  <span className="country-text">Japan: Kids read manga comics daily</span>
                </div>
                <div className="world-fact">
                  <span className="country-flag">🇮🇳</span>
                  <span className="country-text">India: Stories passed down for generations</span>
                </div>
                <div className="world-fact">
                  <span className="country-flag">🇸🇪</span>
                  <span className="country-text">Sweden: Libraries in every neighborhood</span>
                </div>
                <div className="world-fact">
                  <span className="country-flag">🇧🇷</span>
                  <span className="country-text">Brazil: Reading festivals in parks</span>
                </div>
              </div>
              <div className="button-center">
                <button
                  className={`sound-button ${isListening ? "listening" : ""}`}
                  onClick={() =>
                    speakText(
                      "Kids around the world love reading! In Japan, kids read manga comics daily. In India, stories are passed down for generations. Sweden has libraries in every neighborhood. Brazil has reading festivals in parks!",
                    )
                  }
                >
                  <span className="sound-icon">🔊</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="myths-facts-section">
          <h2 className="section-title">Myths vs Facts</h2>
          <div className="myths-facts-container">
            <div className="myth-fact-pair">
              <div className="myth-card">
                <div className="card-header">
                  <span className="myth-icon">❌</span>
                  <h3>Myth</h3>
                </div>
                <p>"Reading is boring and old-fashioned"</p>
                <button
                  className={`sound-button small ${isListening ? "listening" : ""}`}
                  onClick={() => speakText("Myth: Reading is boring and old-fashioned")}
                >
                  <span className="sound-icon">🔊</span>
                </button>
              </div>

              <div className="fact-card">
                <div className="card-header">
                  <span className="fact-icon">✅</span>
                  <h3>Fact</h3>
                </div>
                <p>"Reading is an adventure! Every book is like a new video game or movie in your mind"</p>
                <button
                  className={`sound-button small ${isListening ? "listening" : ""}`}
                  onClick={() =>
                    speakText(
                      "Fact: Reading is an adventure! Every book is like a new video game or movie in your mind",
                    )
                  }
                >
                  <span className="sound-icon">🔊</span>
                </button>
              </div>
            </div>

            <div className="myth-fact-pair">
              <div className="myth-card">
                <div className="card-header">
                  <span className="myth-icon">❌</span>
                  <h3>Myth</h3>
                </div>
                <p>"You need to read for hours to get benefits"</p>
                <button
                  className={`sound-button small ${isListening ? "listening" : ""}`}
                  onClick={() => speakText("Myth: You need to read for hours to get benefits")}
                >
                  <span className="sound-icon">🔊</span>
                </button>
              </div>

              <div className="fact-card">
                <div className="card-header">
                  <span className="fact-icon">✅</span>
                  <h3>Fact</h3>
                </div>
                <p>"Just 20 minutes of daily reading can make a huge difference!"</p>
                <button
                  className={`sound-button small ${isListening ? "listening" : ""}`}
                  onClick={() => speakText("Fact: Just 20 minutes of daily reading can make a huge difference!")}
                >
                  <span className="sound-icon">🔊</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
import React, { useState } from "react"
import Navigation from "../components/Navigation"
import "../styles/custom-styles.css"

//functional component
export default function ReadingBenefitsPage() {
  const [isListening, setIsListening] = useState(false)
  const [selectedBenefit, setSelectedBenefit] = useState(0)

  const benefits = [
    {
      title: "Supercharge Your Brain",
      icon: "🧠",
      color: "#FF6B6B",
      description: "Reading makes your brain stronger and smarter every day!",
      details: [
        "Improves memory and concentration",
        "Builds new neural pathways",
        "Enhances critical thinking skills",
        "Increases processing speed",
      ],
      funFact: "Reading for 30 minutes burns the same calories as a 15-minute walk!",
      image: "/colorful-brain-books-gears.png",
    },
    {
      title: "Expand Your Vocabulary",
      icon: "📝",
      color: "#4ECDC4",
      description: "Learn new words and express yourself better!",
      details: [
        "Learn 1000+ new words per year",
        "Improve communication skills",
        "Better writing abilities",
        "Enhanced self-expression",
      ],
      funFact: "Kids who read regularly know 50% more words than non-readers!",
      image: "/floating-words-child.png",
    },
    {
      title: "Boost Academic Performance",
      icon: "🎓",
      color: "#45B7D1",
      description: "Reading helps you excel in all school subjects!",
      details: [
        "Better grades across all subjects",
        "Improved test scores",
        "Enhanced comprehension skills",
        "Stronger analytical abilities",
      ],
      funFact: "Students who read for pleasure score 14% higher on tests!",
      image: "/successful-student.png",
    },
    {
      title: "Develop Empathy",
      icon: "❤️",
      color: "#96CEB4",
      description: "Understand others better and build stronger friendships!",
      details: [
        "Better understanding of emotions",
        "Improved social skills",
        "Stronger relationships",
        "Cultural awareness",
      ],
      funFact: "Reading fiction increases empathy by 30%!",
      image: "/diverse-children-sharing.png",
    },
    {
      title: "Reduce Stress & Anxiety",
      icon: "😌",
      color: "#FFEAA7",
      description: "Reading is like meditation for your mind!",
      details: ["Lowers stress hormones", "Promotes relaxation", "Improves sleep quality", "Reduces anxiety levels"],
      funFact: "Just 6 minutes of reading can reduce stress by 68%!",
      image: "/calm-child-reading-nature.png",
    },
    {
      title: "Spark Creativity",
      icon: "🎨",
      color: "#DDA0DD",
      description: "Unleash your imagination and creative potential!",
      details: [
        "Stimulates imagination",
        "Inspires creative thinking",
        "Enhances problem-solving",
        "Encourages innovation",
      ],
      funFact: "Creative people read 2x more than average!",
      image: "/creative-child-art-books.png",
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
    <div className="reading-benefits-page">
      <Navigation currentPage="reading-benefits" />

      <header className="benefits-header">
        <h1 className="benefits-title">Amazing Reading Benefits</h1>
        <p className="benefits-subtitle">Discover all the wonderful ways reading helps you grow and succeed!</p>
        <div className="button-center">
          <button
            className={`sound-button ${isListening ? "listening" : ""}`}
            onClick={() =>
              speakText("Amazing Reading Benefits. Discover all the wonderful ways reading helps you grow and succeed!")
            }
          >
            <span className="sound-icon">🔊</span>
          </button>
        </div>
      </header>

      {/* Benefits Overview */}
      <section className="benefits-overview">
        <div className="overview-grid">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className={`benefit-preview ${index === selectedBenefit ? "active" : ""}`}
              style={{ "--benefit-color": benefit.color }}
              onClick={() => setSelectedBenefit(index)}
            >
              <div className="preview-icon">{benefit.icon}</div>
              <h3 className="preview-title">{benefit.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Detailed Benefit Display */}
      <section className="benefit-detail">
        <div className="detail-container">
          <div className="detail-content">
            <div className="detail-header">
              <div className="detail-icon" style={{ backgroundColor: benefits[selectedBenefit].color }}>
                {benefits[selectedBenefit].icon}
              </div>
              <div className="detail-text">
                <h2 className="detail-title">{benefits[selectedBenefit].title}</h2>
                <p className="detail-description">{benefits[selectedBenefit].description}</p>
                <div className="button-center">
                  <button
                    className={`sound-button ${isListening ? "listening" : ""}`}
                    onClick={() =>
                      speakText(`${benefits[selectedBenefit].title}. ${benefits[selectedBenefit].description}`)
                    }
                  >
                    <span className="sound-icon">🔊</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="detail-image">
              <img src={benefits[selectedBenefit].image || "/placeholder.svg"} alt={benefits[selectedBenefit].title} />
            </div>

            <div className="detail-points">
              <h3>How it helps you:</h3>
              <ul>
                {benefits[selectedBenefit].details.map((detail, index) => (
                  <li key={index} className="detail-point">
                    <span className="point-bullet">✨</span>
                    <span className="point-text">{detail}</span>
                    <button className={`sound-button small ${isListening ? "listening" : ""}`} onClick={() => speakText(detail)}>
                      <span className="sound-icon">🔊</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="fun-fact">
              <div className="fun-fact-icon">🤯</div>
              <div className="fun-fact-content">
                <h4>Fun Fact:</h4>
                <p>{benefits[selectedBenefit].funFact}</p>
                <div className="button-center">
                  <button
                    className={`sound-button ${isListening ? "listening" : ""}`}
                    onClick={() => speakText(`Fun fact: ${benefits[selectedBenefit].funFact}`)}
                  >
                    <span className="sound-icon">🔊</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Benefits Game */}
      <section className="benefits-game">
        <h2 className="section-title">🎮 Benefits Matching Game</h2>
        <div className="game-container">
          <div className="game-instructions">
            <p>Match the reading activity with its benefit!</p>
            <div className="button-center">
              <button
                className={`sound-button ${isListening ? "listening" : ""}`}
                onClick={() => speakText("Match the reading activity with its benefit! This is a fun way to learn!")}
              >
                <span className="sound-icon">🔊</span>
              </button>
            </div>
          </div>

          <div className="matching-game">
            <div className="game-column">
              <h3>Activities</h3>
              <div className="game-items">
                <div className="game-item activity">📚 Reading before bed</div>
                <div className="game-item activity">🧙‍♂️ Reading fantasy stories</div>
                <div className="game-item activity">📖 Reading daily</div>
                <div className="game-item activity">👥 Reading with friends</div>
              </div>
            </div>

            <div className="game-column">
              <h3>Benefits</h3>
              <div className="game-items">
                <div className="game-item benefit">😴 Better sleep</div>
                <div className="game-item benefit">🎨 More creativity</div>
                <div className="game-item benefit">🧠 Stronger brain</div>
                <div className="game-item benefit">❤️ Better friendships</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Timeline - Redesigned */}
      <section className="benefits-timeline">
        <h2 className="section-title">⏰ When You'll See Benefits</h2>
        <div className="button-center">
          <button
            className={`sound-button ${isListening ? "listening" : ""}`}
            onClick={() =>
              speakText("When you'll see benefits from reading daily. Here's your reading journey timeline!")
            }
          >
            <span className="sound-icon">🔊</span>
          </button>
        </div>

        <div className="timeline-grid">
          <div className="timeline-card week-1">
            <div className="card-header">
              <div className="time-badge">1 Week</div>
              <div className="benefit-emoji">😴</div>
            </div>
            <div className="card-content">
              <h3>Better Sleep & Relaxation</h3>
              <p>You'll feel more calm and peaceful. Reading before bed helps you sleep like a baby!</p>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: "25%" }}></div>
              </div>
            </div>
            <button
              className={`card-sound-button ${isListening ? "listening" : ""}`}
              onClick={() => speakText("After 1 week of daily reading, you'll feel more relaxed and sleep better")}
            >
              <span className="sound-icon">🔊</span>
            </button>
          </div>

          <div className="timeline-card month-1">
            <div className="card-header">
              <div className="time-badge">1 Month</div>
              <div className="benefit-emoji">🎯</div>
            </div>
            <div className="card-content">
              <h3>Better Focus & New Words</h3>
              <p>Your brain gets stronger! You'll learn lots of new words and concentrate better in school.</p>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: "50%" }}></div>
              </div>
            </div>
            <button
              className={`card-sound-button ${isListening ? "listening" : ""}`}
              onClick={() =>
                speakText("After 1 month of daily reading, your vocabulary will grow and focus will improve")
              }
            >
              <span className="sound-icon">🔊</span>
            </button>
          </div>

          <div className="timeline-card month-3">
            <div className="card-header">
              <div className="time-badge">3 Months</div>
              <div className="benefit-emoji">🎨</div>
            </div>
            <div className="card-content">
              <h3>Amazing Grades & Creativity</h3>
              <p>Your teachers will be impressed! You'll get better grades and have incredible creativity.</p>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: "75%" }}></div>
              </div>
            </div>
            <button
              className={`card-sound-button ${isListening ? "listening" : ""}`}
              onClick={() =>
                speakText("After 3 months of daily reading, you'll see better grades and increased creativity")
              }
            >
              <span className="sound-icon">🔊</span>
            </button>
          </div>

          <div className="timeline-card year-1">
            <div className="card-header">
              <div className="time-badge">1 Year</div>
              <div className="benefit-emoji">⭐</div>
            </div>
            <div className="card-content">
              <h3>Reading Superstar!</h3>
              <p>Congratulations! You're now a reading champion with super brain powers!</p>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: "100%" }}></div>
              </div>
            </div>
            <button
              className={`card-sound-button ${isListening ? "listening" : ""}`}
              onClick={() =>
                speakText("After 1 year of daily reading, you'll be a reading superstar with amazing skills!")
              }
            >
              <span className="sound-icon">🔊</span>
            </button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="cta-container">
          <h2>Ready to Start Your Reading Journey?</h2>
          <p>Every great reader started with just one book. Your adventure begins today!</p>
          <div className="cta-buttons">
            <button className="cta-button primary" onClick={() => (window.location.href = "/good-habits")}>
              Build Reading Habits
            </button>
            <button className="cta-button secondary" onClick={() => (window.location.href = "/use-case")}>
              See Success Stories
            </button>
          </div>
          <div className="button-center">
            <button
              className={`sound-button ${isListening ? "listening" : ""}`}
              onClick={() =>
                speakText(
                  "Ready to start your reading journey? Every great reader started with just one book. Your adventure begins today!",
                )
              }
            >
              <span className="sound-icon">🔊</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
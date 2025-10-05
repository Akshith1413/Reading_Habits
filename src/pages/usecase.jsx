import React, { Component } from "react";
//class component
export default class UseCasePage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isListening: false,
      currentStory: 0,
      stories: [
        {
          name: "Emma's Adventure",
          age: "Age 8",
          before: "Emma used to spend all day watching TV and playing games. She felt bored and couldn't focus in school.",
          after:
            "After reading 30 minutes daily, Emma's grades improved, she became more creative, and made new friends who love books too!",
          image: "/children-reading-rainbow.png",
          improvement: "📈 Grades up by 25%",
        },
        {
          name: "Alex's Journey",
          age: "Age 10",
          before: "Alex was shy and had trouble expressing his thoughts. He often felt left out in group activities.",
          after:
            "Reading adventure books gave Alex confidence! Now he tells amazing stories and leads his class reading club.",
          image: "/placeholder-6dzj4.png",
          improvement: "🗣️ Confidence boosted!",
        },
        {
          name: "Sophia's Discovery",
          age: "Age 9",
          before: "Sophia had a hard time sleeping and often had nightmares. She was always tired during the day.",
          after: "Reading bedtime stories helped Sophia sleep better. She dreams of magical places and wakes up refreshed!",
          image: "/flying-books-magic.png",
          improvement: "😴 Better sleep quality",
        },
      ],
    };
  }

  speakText = (text) => {
    if ("speechSynthesis" in window) {
      this.setState({ isListening: true });
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1.2;
      utterance.onend = () => this.setState({ isListening: false });
      speechSynthesis.speak(utterance);
    }
  };

  setCurrentStory = (index) => {
    this.setState({ currentStory: index });
  };

  render() {
    const { isListening, currentStory, stories } = this.state;

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-50 to-indigo-100">
        <div className="use-case-page">
          <section className="page-content">
            <div className="content-section">
              <h1 className="page-title">Real Stories, Real Changes</h1>
              <p className="page-subtitle">See how reading transforms kids' lives!</p>
              <div className="button-center">
                <button
                  className={`sound-button ${isListening ? "listening" : ""}`}
                  onClick={() => this.speakText("Real Stories, Real Changes. See how reading transforms kids' lives!")}
                >
                  <span className="sound-icon">🔊</span>
                </button>
              </div>
            </div>
          </section>

          {/* Story Showcase */}
          <section className="page-content">
            <div className="content-section">
              <div className="story-navigation">
                {stories.map((_, index) => (
                  <button
                    key={index}
                    className={`story-nav-btn ${index === currentStory ? "active" : ""}`}
                    onClick={() => this.setCurrentStory(index)}
                  >
                    Story {index + 1}
                  </button>
                ))}
              </div>

              <div className="story-container">
                {stories.map((story, index) => (
                  <div key={index} className={`story-card ${index === currentStory ? "active" : ""}`}>
                    <div className="story-header">
                      <img src={story.image || "/api/placeholder/120/120"} alt={story.name} className="story-image" />
                      <div className="story-info">
                        <h2 className="story-name">{story.name}</h2>
                        <p className="story-age">{story.age}</p>
                        <div className="improvement-badge">{story.improvement}</div>
                      </div>
                    </div>

                    <div className="story-content">
                      <div className="before-after">
                        <div className="before-section">
                          <h3>😔 Before Reading</h3>
                          <p>{story.before}</p>
                          <div className="button-center">
                            <button
                              className={`sound-button ${isListening ? "listening" : ""}`}
                              onClick={() => this.speakText(`Before reading: ${story.before}`)}
                            >
                              <span className="sound-icon">🔊</span>
                            </button>
                          </div>
                        </div>

                        <div className="transformation-arrow">
                          <div className="arrow">➡️</div>
                          <span>Reading Magic!</span>
                        </div>

                        <div className="after-section">
                          <h3>😊 After Reading</h3>
                          <p>{story.after}</p>
                          <div className="button-center">
                            <button
                              className={`sound-button ${isListening ? "listening" : ""}`}
                              onClick={() => this.speakText(`After reading: ${story.after}`)}
                            >
                              <span className="sound-icon">🔊</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Interactive Demo */}
          <section className="page-content">
            <div className="content-section">
              <h2 className="section-title">Try It Yourself!</h2>
              <div className="cards-grid">
                <div className="nav-card">
                  <div className="card-icon">📚</div>
                  <h3 className="card-title">Reading Challenge</h3>
                  <p className="card-description">Start with just 10 minutes a day and watch the magic happen!</p>
                  <div className="challenge-tracker">
                    <div className="day-boxes">
                      {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                        <div key={day} className="day-box">
                          <span>Day {day}</span>
                          <div className="checkbox">✓</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="button-center">
                    <button
                      className={`sound-button ${isListening ? "listening" : ""}`}
                      onClick={() =>
                        this.speakText(
                          "Start with just 10 minutes a day and watch the magic happen! Try our 7-day reading challenge."
                        )
                      }
                    >
                      <span className="sound-icon">🔊</span>
                    </button>
                  </div>
                </div>

                <div className="nav-card">
                  <div className="card-icon">🎯</div>
                  <h3 className="card-title">Reading Goals</h3>
                  <p className="card-description">Set fun goals and celebrate your achievements!</p>
                  <div className="goals-list">
                    <div className="goal-item">🏆 Read 5 books this month</div>
                    <div className="goal-item">🌟 Try a new genre</div>
                    <div className="goal-item">👥 Share a story with friends</div>
                    <div className="goal-item">📝 Write a book review</div>
                  </div>
                  <div className="button-center">
                    <button
                      className={`sound-button ${isListening ? "listening" : ""}`}
                      onClick={() =>
                        this.speakText(
                          "Set fun reading goals like reading 5 books this month, trying a new genre, sharing stories with friends, and writing book reviews!"
                        )
                      }
                    >
                      <span className="sound-icon">🔊</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Success Statistics */}
          <section className="page-content">
            <div className="content-section">
              <h2 className="section-title">Amazing Results!</h2>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-number">95%</div>
                  <div className="stat-label">Kids improve focus</div>
                  <div className="button-center">
                    <button
                      className={`sound-button ${isListening ? "listening" : ""}`}
                      onClick={() => this.speakText("95 percent of kids improve their focus through daily reading")}
                    >
                      <span className="sound-icon">🔊</span>
                    </button>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">80%</div>
                  <div className="stat-label">Better grades</div>
                  <div className="button-center">
                    <button
                      className={`sound-button ${isListening ? "listening" : ""}`}
                      onClick={() => this.speakText("80 percent of kids get better grades when they read daily")}
                    >
                      <span className="sound-icon">🔊</span>
                    </button>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">90%</div>
                  <div className="stat-label">More creative</div>
                  <div className="button-center">
                    <button
                      className={`sound-button ${isListening ? "listening" : ""}`}
                      onClick={() => this.speakText("90 percent of kids become more creative through reading")}
                    >
                      <span className="sound-icon">🔊</span>
                    </button>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">85%</div>
                  <div className="stat-label">Sleep better</div>
                  <div className="button-center">
                    <button
                      className={`sound-button ${isListening ? "listening" : ""}`}
                      onClick={() => this.speakText("85 percent of kids sleep better when they read before bed")}
                    >
                      <span className="sound-icon">🔊</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }
}
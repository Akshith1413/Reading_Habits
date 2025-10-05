import React, { useState } from "react"

export default function ContactPage() {
  const [isListening, setIsListening] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    message: "",
    favoriteBook: "",
  })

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

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Thank you for your message! We love hearing from young readers like you! 📚✨")
  }

  return (
    <div className="contact-page">
      {/* Contact Form */}
      <section className="page-content">
        <div className="content-section">
          <h2>Share Your Reading Story!</h2>
          <p>Tell us about your favorite books, ask questions, or just say hello!</p>
          <button
            className={`sound-button ${isListening ? "listening" : ""}`}
            onClick={() =>
              speakText(
                "Share your reading story! Tell us about your favorite books, ask questions, or just say hello!",
              )
            }
          >
            <span className="sound-icon">🔊</span>
          </button>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name 👋</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="What should we call you?"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address 📧</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your.email@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="age">Your Age 🎂</label>
              <select id="age" name="age" value={formData.age} onChange={handleInputChange} required>
                <option value="">Select your age</option>
                <option value="5-7">5-7 years old</option>
                <option value="8-10">8-10 years old</option>
                <option value="11-13">11-13 years old</option>
                <option value="14+">14+ years old</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="favoriteBook">Favorite Book 📚</label>
              <input
                type="text"
                id="favoriteBook"
                name="favoriteBook"
                value={formData.favoriteBook}
                onChange={handleInputChange}
                placeholder="What's your favorite book?"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message 💌</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell us about your reading adventures, ask questions, or share what you'd like to see on our website!"
                rows={5}
                required
              />
            </div>

            <button type="submit" className="submit-button">
              Send Message 🚀
            </button>
          </form>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="page-content">
        <div className="content-section">
          <h2>Other Ways to Connect</h2>
          <div className="cards-grid">
            <div className="nav-card">
              <div className="card-icon">📧</div>
              <h3 className="card-title">Email Us</h3>
              <p className="card-description">hello@readingadventure.com - We reply within 24 hours!</p>
              <div className="button-center">
                <button
                  className={`sound-button ${isListening ? "listening" : ""}`}
                  onClick={() => speakText("Email us at hello@readingadventure.com. We reply within 24 hours!")}
                >
                  <span className="sound-icon">🔊</span>
                </button>
              </div>
            </div>

            <div className="nav-card">
              <div className="card-icon">📱</div>
              <h3 className="card-title">Follow Us</h3>
              <p className="card-description">@ReadingAdventure - Daily reading tips and fun!</p>
              <div className="button-center">
                <button
                  className={`sound-button ${isListening ? "listening" : ""}`}
                  onClick={() => speakText("Follow us @ReadingAdventure for daily reading tips and fun!")}
                >
                  <span className="sound-icon">🔊</span>
                </button>
              </div>
            </div>

            <div className="nav-card">
              <div className="card-icon">🏫</div>
              <h3 className="card-title">School Visits</h3>
              <p className="card-description">We visit schools! Ask your teacher to invite us!</p>
              <div className="button-center">
                <button
                  className={`sound-button ${isListening ? "listening" : ""}`}
                  onClick={() =>
                    speakText("We visit schools! Ask your teacher to invite us for a fun reading presentation!")
                  }
                >
                  <span className="sound-icon">🔊</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="page-content">
        <div className="content-section">
          <h2>Frequently Asked Questions</h2>

          <div className="fact-card">
            <div className="fact-icon">📅</div>
            <h3>How often should I read?</h3>
            <p>Try to read for at least 20 minutes every day! Even 10 minutes is great to start with.</p>
            <div className="button-center">
              <button
                className={`sound-button ${isListening ? "listening" : ""}`}
                onClick={() =>
                  speakText(
                    "How often should I read? Try to read for at least 20 minutes every day! Even 10 minutes is great to start with.",
                  )
                }
              >
                <span className="sound-icon">🔊</span>
              </button>
            </div>
          </div>

          <div className="fact-card">
            <div className="fact-icon">😕</div>
            <h3>What if I don't like reading?</h3>
            <p>
              You just haven't found the right book yet! Try different types - comics, adventure, mystery, or science
              books!
            </p>
            <div className="button-center">
              <button
                className={`sound-button ${isListening ? "listening" : ""}`}
                onClick={() =>
                  speakText(
                    "What if I don't like reading? You just haven't found the right book yet! Try different types like comics, adventure, mystery, or science books!",
                  )
                }
              >
                <span className="sound-icon">🔊</span>
              </button>
            </div>
          </div>

          <div className="fact-card">
            <div className="fact-icon">📱</div>
            <h3>Can I read on a tablet or phone?</h3>
            <p>
              Yes! Digital books count too. But try to balance screen time with physical books for your eyes' health.
            </p>
            <div className="button-center">
              <button
                className={`sound-button ${isListening ? "listening" : ""}`}
                onClick={() =>
                  speakText(
                    "Can I read on a tablet or phone? Yes! Digital books count too. But try to balance screen time with physical books for your eyes' health.",
                  )
                }
              >
                <span className="sound-icon">🔊</span>
              </button>
            </div>
          </div>

          <div className="fact-card">
            <div className="fact-icon">🤔</div>
            <h3>How do I remember what I read?</h3>
            <p>Keep a reading journal! Write down your favorite parts, characters, and what you learned.</p>
            <div className="button-center">
              <button
                className={`sound-button ${isListening ? "listening" : ""}`}
                onClick={() =>
                  speakText(
                    "How do I remember what I read? Keep a reading journal! Write down your favorite parts, characters, and what you learned.",
                  )
                }
              >
                <span className="sound-icon">🔊</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Reading Community */}
      <section className="page-content">
        <div className="content-section">
          <h2>Join Our Reading Community!</h2>
          <div className="cards-grid">
            <div className="nav-card">
              <div className="card-icon">👥</div>
              <h3 className="card-title">Reading Buddies</h3>
              <p className="card-description">Connect with other young readers and share book recommendations!</p>
              <div className="button-center">
                <button
                  className={`sound-button ${isListening ? "listening" : ""}`}
                  onClick={() =>
                    speakText("Reading Buddies: Connect with other young readers and share book recommendations!")
                  }
                >
                  <span className="sound-icon">🔊</span>
                </button>
              </div>
            </div>

            <div className="nav-card">
              <div className="card-icon">🏆</div>
              <h3 className="card-title">Reading Challenges</h3>
              <p className="card-description">Participate in fun monthly reading challenges and earn badges!</p>
              <div className="button-center">
                <button
                  className={`sound-button ${isListening ? "listening" : ""}`}
                  onClick={() =>
                    speakText("Reading Challenges: Participate in fun monthly reading challenges and earn badges!")
                  }
                >
                  <span className="sound-icon">🔊</span>
                </button>
              </div>
            </div>

            <div className="nav-card">
              <div className="card-icon">📚</div>
              <h3 className="card-title">Book Club</h3>
              <p className="card-description">Join our virtual book club and discuss amazing stories with friends!</p>
              <div className="button-center">
                <button
                  className={`sound-button ${isListening ? "listening" : ""}`}
                  onClick={() =>
                    speakText("Book Club: Join our virtual book club and discuss amazing stories with friends!")
                  }
                >
                  <span className="sound-icon">🔊</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
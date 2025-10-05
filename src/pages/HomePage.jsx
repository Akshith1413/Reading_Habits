import { useState, useEffect } from "react";

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isListening, setIsListening] = useState(false);

  const slides = [
    {
      title: "Welcome to Reading Adventure!",
      subtitle: "Discover the magical world of books",
      image: "/children-reading-rainbow.png",
    },
    {
      title: "Build Your Knowledge",
      subtitle: "Every book opens a new door to learning",
      image: "/knowledge-building-books.png",
    },
    {
      title: "Spark Your Imagination",
      subtitle: "Let stories take you to amazing places",
      image: "/flying-books-magic.png",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const speakText = (text) => {
    if ("speechSynthesis" in window) {
      setIsListening(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1.2;
      utterance.onend = () => setIsListening(false);
      speechSynthesis.speak(utterance);
    }
  };

  const navigationCards = [
    {
      title: "Use Case",
      description: "See how reading transforms lives",
      icon: "📚",
      path: "/use-case",
      color: "#FF6B6B",
    },
    {
      title: "Information",
      description: "Learn about reading habits",
      icon: "💡",
      path: "/info",
      color: "#4ECDC4",
    },
    {
      title: "Good Habits",
      description: "Build amazing reading routines",
      icon: "⭐",
      path: "/good-habits",
      color: "#45B7D1",
    },
    {
      title: "Reading Benefits",
      description: "Discover why reading is awesome",
      icon: "🌟",
      path: "/reading-benefits",
      color: "#96CEB4",
    },
    {
      title: "Contact Us",
      description: "Get in touch with us",
      icon: "📞",
      path: "/contact",
      color: "#FFEAA7",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-50 to-indigo-100">
      <div className="homepage">
        {/* Hero Section with Carousel */}
        <section className="hero-section">
          <div className="hero-carousel">
            {slides.map((slide, index) => (
              <div key={index} className={`hero-slide ${index === currentSlide ? "active" : ""}`}>
                <div className="hero-content">
                  <h1 className="hero-title">{slide.title}</h1>
                  <p className="hero-subtitle">{slide.subtitle}</p>
                  <button
                    className={`sound-button ${isListening ? "listening" : ""}`}
                    onClick={() => speakText(`${slide.title}. ${slide.subtitle}`)}
                    disabled={isListening}
                  >
                    <span className="sound-icon">{isListening ? "🔊" : "🔊"}</span>
                    
                  </button>
                </div>
                <div className="hero-image">
                  <img src={slide.image || "/api/placeholder/400/300"} alt={slide.title} />
                </div>
              </div>
            ))}
          </div>

          <div className="carousel-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentSlide ? "active" : ""}`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </section>

        {/* Navigation Cards */}
        <section className="navigation-section">
          <h2 className="section-title">Explore Our Reading World</h2>
          <div className="cards-grid">
            {navigationCards.map((card, index) => (
              <div
                key={index}
                className="nav-card"
                style={{ "--card-color": card.color }}
                onClick={() => console.log(`Navigate to ${card.path}`)}
              >
                <div className="card-icon">{card.icon}</div>
                <h3 className="card-title">{card.title}</h3>
                <p className="card-description">{card.description}</p>
                <button
                  className={`sound-button ${isListening ? "listening" : ""}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    speakText(`${card.title}. ${card.description}`);
                  }}
                  disabled={isListening}
                >
                  <span className="sound-icon">🔊</span>
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Fun Facts Section */}
        <section className="fun-facts-section">
          <h2 className="section-title">Did You Know?</h2>
          <div className="facts-container">
            <div className="fact-card">
              <div className="fact-icon">🧠</div>
              <p>Reading for just 6 minutes can reduce stress by 68%!</p>
              <div className="button-center">
                <button
                  className={`sound-button ${isListening ? "listening" : ""}`}
                  onClick={() => speakText("Reading for just 6 minutes can reduce stress by 68 percent!")}
                >
                  <span className="sound-icon">🔊</span>
                </button>
              </div>
            </div>
            <div className="fact-card">
              <div className="fact-icon">📖</div>
              <p>Children who read daily score higher on tests!</p>
              <div className="button-center">
                <button
                  className={`sound-button ${isListening ? "listening" : ""}`}
                  onClick={() => speakText("Children who read daily score higher on tests!")}
                >
                  <span className="sound-icon">🔊</span>
                </button>
              </div>
            </div>
            <div className="fact-card">
              <div className="fact-icon">🌈</div>
              <p>Reading expands your vocabulary by 1000+ words per year!</p>
              <div className="button-center">
                <button
                  className={`sound-button ${isListening ? "listening" : ""}`}
                  onClick={() => speakText("Reading expands your vocabulary by 1000 plus words per year!")}
                >
                  <span className="sound-icon">🔊</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
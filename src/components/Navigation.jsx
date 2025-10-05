import React, { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom" // if you use react-router

export default function Navigation() {
  const navigate = useNavigate()
  const location = useLocation()
  const [isListening] = useState(false)

  const navItems = [
    { path: "/", label: "Home", icon: "🏠", color: "#FF6B6B" },
    { path: "/use-case", label: "Use Case", icon: "📚", color: "#4ECDC4" },
    { path: "/info", label: "Info", icon: "💡", color: "#45B7D1" },
    { path: "/good-habits", label: "Good Habits", icon: "⭐", color: "#96CEB4" },
    { path: "/reading-benefits", label: "Benefits", icon: "🌟", color: "#FFEAA7" },
    { path: "/contact", label: "Contact", icon: "📞", color: "#DDA0DD" },
  ]

  const currentItem = navItems.find((item) => item.path === location.pathname) || navItems[0]

  return (
    <nav className="floating-nav" style={{ backgroundColor: currentItem.color }}>
      <div className="nav-container">
        <div className="nav-logo" style={{ color: "white" }}>
          <span className="logo-icon">{currentItem.icon}</span>
          <span className="logo-text">Reading Adventure</span>
        </div>

        <div className="nav-items">
          {navItems.map((item) => (
            <button
              key={item.path}
              className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
              onClick={() => navigate(item.path)}
              style={{
                color: location.pathname === item.path ? item.color : "white",
                backgroundColor: location.pathname === item.path ? "white" : "transparent",
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}

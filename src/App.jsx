import React from "react"
import Navigation from "./components/Navigation"
import HomePage from "./pages/HomePage"
import UseCase from "./pages/usecase"
import Info from "./pages/info"
import GoodHabits from "./pages/goodHabits"
import ReadingBenefits from "./pages/readingbenefits"
import Contact from "./pages/contact"
import { BrowserRouter, Routes, Route } from "react-router-dom"
export default function App() {
  return (
    <div>
      <Navigation />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/use-case" element={<UseCase />} />
          <Route path="/info" element={<Info />} />
          <Route path="/good-habits" element={<GoodHabits />} />
          <Route path="/reading-benefits" element={<ReadingBenefits />} />
        </Routes>
      </main>
    </div>
  )
}

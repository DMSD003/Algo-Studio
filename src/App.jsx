import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./Pages/About";
import BackgroundWrapper from "./Components/Layout/BackgroundWrapper";
import Visualiser from './Pages/visualiser';

function App() {
  

  return (
    <BackgroundWrapper>
      <Router>
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/visualiser" element={<Visualiser />} />
        </Routes>
      </Router>
    </BackgroundWrapper>
  )
}

export default App

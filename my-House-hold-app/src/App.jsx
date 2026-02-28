import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './compoments/Home'
import Report from './compoments/Report'
import AppLayout from './compoments/AppLayout'
import './App.css'

function App() {
  return (
    <Router>
        <Routes>
          <Route path= "/" element={<AppLayout />} >
            <Route path="/" element={<Home />} />
            <Route path="/report" element={<Report />} />
            <Route path="*" element={<div>404 Not Found</div>} />
          </Route>
           
        </Routes>

    </Router>
  )
}


export default App

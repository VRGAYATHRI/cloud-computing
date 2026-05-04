import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Upload from './pages/Upload.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { Box } from '@mui/material'

function App() {
  const [analysisData, setAnalysisData] = useState(null)

  return (
    <Router>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#0f172a' }}>
        <Header />
        <Box component="main" sx={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route 
              path="/upload" 
              element={<Upload setAnalysisData={setAnalysisData} />} 
            />
            <Route 
              path="/dashboard" 
              element={<Dashboard data={analysisData} />} 
            />
          </Routes>
        </Box>
        <Footer />
      </Box>
    </Router>
  )
}

export default App

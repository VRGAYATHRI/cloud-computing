import { useState } from 'react'
import { Box, Typography, Container, Paper, Button, CircularProgress, Alert } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { motion, AnimatePresence } from 'framer-motion'
import { CloudUpload, CheckCircle } from '@mui/icons-material'

const Upload = ({ setAnalysisData }) => {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile) {
      const extension = selectedFile.name.split('.').pop().toLowerCase()
      if (!['pdf', 'docx'].includes(extension)) {
        setError('Invalid file type. Please upload a PDF or DOCX file.')
        setFile(null)
        return
      }
      setError(null)
      setFile(selectedFile)
    }
  }

  const handleUpload = async () => {
    if (!file) return
    setLoading(true)
    setError(null)

    const formData = new FormData()
    formData.append('file', file)

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await axios.post(`${apiUrl}/api/analyze`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setAnalysisData(response.data.analysis)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'An error occurred. Check your backend logs.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container maxWidth="sm" sx={{ pt: 10, pb: 10 }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Paper 
          elevation={0}
          sx={{ 
            p: 5, 
            textAlign: 'center', 
            border: '2px dashed #334155', 
            bgcolor: 'rgba(30, 41, 59, 0.5)',
            backdropFilter: 'blur(10px)',
            borderRadius: 6
          }}
        >
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 800 }}>
            Upload Your Resume
          </Typography>
          
          <Box sx={{ mb: 4, mt: 4 }}>
            <input
              accept=".pdf,.docx"
              style={{ display: 'none' }}
              id="raised-button-file"
              type="file"
              onChange={handleFileChange}
            />
            <label htmlFor="raised-button-file">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  variant="outlined"
                  component="span"
                  startIcon={<CloudUpload />}
                  sx={{ py: 3, px: 6, borderStyle: 'dashed', borderRadius: 4, width: '100%' }}
                >
                  {file ? file.name : 'Choose File'}
                </Button>
              </motion.div>
            </label>
          </Box>

          <AnimatePresence>
            {file && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
                  <CheckCircle sx={{ mr: 1 }} />
                  <Typography variant="body2">{file.name} ready for analysis</Typography>
                </Box>
              </motion.div>
            )}
          </AnimatePresence>

          {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

          <Button
            variant="contained"
            fullWidth
            size="large"
            disabled={!file || loading}
            onClick={handleUpload}
            sx={{ 
              py: 2, 
              borderRadius: 4,
              boxShadow: '0 10px 15px -3px rgba(99, 102, 241, 0.4)',
              background: 'linear-gradient(90deg, #6366f1 0%, #4f46e5 100%)'
            }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Start AI Analysis'}
          </Button>

          {loading && (
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
                Scanning document with Azure AI...
              </Typography>
            </motion.div>
          )}
        </Paper>
      </motion.div>
    </Container>
  )
}

export default Upload

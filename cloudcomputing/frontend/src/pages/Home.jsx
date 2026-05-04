import { Box, Typography, Container, Button, Grid, Card, CardContent, Avatar, Stack } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  CloudUpload, 
  Assessment, 
  AutoFixHigh, 
  GitHub,
  LinkedIn,
  Twitter
} from '@mui/icons-material'

const Home = () => {
  const features = [
    { 
      title: "Instant Extraction", 
      desc: "Extract text from PDF and DOCX files accurately using Azure AI.",
      icon: <CloudUpload sx={{ fontSize: 40, color: '#818cf8' }} />,
      glow: "rgba(99, 102, 241, 0.2)"
    },
    { 
      title: "ATS Analysis", 
      desc: "Identify missing skills and get an industry-standard ATS score.",
      icon: <Assessment sx={{ fontSize: 40, color: '#f472b6' }} />,
      glow: "rgba(236, 72, 153, 0.2)"
    },
    { 
      title: "AI Suggestions", 
      desc: "Receive personalized improvement suggestions powered by Gemini.",
      icon: <AutoFixHigh sx={{ fontSize: 40, color: '#818cf8' }} />,
      glow: "rgba(99, 102, 241, 0.2)"
    }
  ];

  return (
    <Box sx={{ position: 'relative', overflow: 'hidden' }}>
      {/* Animated Background Blobs */}
      <Box sx={{
        position: 'absolute', top: -200, left: -200, width: 600, height: 600,
        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
        animation: 'pulse-glow 10s infinite', zIndex: -1
      }} />
      <Box sx={{
        position: 'absolute', top: 200, right: -200, width: 500, height: 500,
        background: 'radial-gradient(circle, rgba(236, 72, 153, 0.1) 0%, transparent 70%)',
        animation: 'pulse-glow 15s infinite reverse', zIndex: -1
      }} />

      <Container maxWidth="lg" sx={{ pt: 12, pb: 15 }}>
        {/* Hero Section */}
        <Box sx={{ textAlign: 'center', mb: 15 }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: "spring", bounce: 0.4 }}
          >
            <Typography variant="h1" gutterBottom sx={{ 
              fontWeight: 900,
              background: 'linear-gradient(135deg, #fff 0%, #6366f1 50%, #ec4899 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: { xs: '3.5rem', md: '6rem' },
              letterSpacing: '-3px',
              lineHeight: 1,
              mb: 4,
              filter: 'drop-shadow(0 0 30px rgba(99, 102, 241, 0.3))'
            }}>
              The Future of <br/> Your Career
            </Typography>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: '800px', mx: 'auto', mb: 8, fontSize: '1.3rem', fontWeight: 300, opacity: 0.8 }}>
              Harness the power of Azure AI and Gemini to transform your resume into a job-landing machine.
            </Typography>
            <Stack direction="row" spacing={3} justifyContent="center">
              <Button 
                component={RouterLink} 
                to="/upload" 
                variant="contained" 
                size="large" 
                sx={{ 
                  px: 8, py: 2.5, borderRadius: 100, fontSize: '1.3rem', fontWeight: 900,
                  background: 'linear-gradient(45deg, #6366f1, #ec4899)',
                  boxShadow: '0 0 40px rgba(99, 102, 241, 0.5)',
                  '&:hover': { boxShadow: '0 0 60px rgba(99, 102, 241, 0.8)' }
                }}
              >
                Analyze Now
              </Button>
            </Stack>
          </motion.div>
        </Box>

        {/* Cinematic Features Grid */}
        <Grid container spacing={4} sx={{ mb: 15 }}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + (index * 0.2), type: "spring" }}
                whileHover={{ y: -15 }}
              >
                <Card sx={{ 
                  height: '100%', borderRadius: 8, 
                  bgcolor: 'rgba(255, 255, 255, 0.03)', 
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: `0 20px 40px -10px ${feature.glow}`,
                  position: 'relative', overflow: 'hidden'
                }}>
                  <CardContent sx={{ p: 5, textAlign: 'center' }}>
                    <Box sx={{ mb: 4, display: 'inline-flex', p: 3, borderRadius: 5, bgcolor: 'rgba(255,255,255,0.05)' }}>
                      {feature.icon}
                    </Box>
                    <Typography variant="h5" gutterBottom sx={{ fontWeight: 900, letterSpacing: '-0.5px' }}>{feature.title}</Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ opacity: 0.7 }}>{feature.desc}</Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Modern Footer */}
      <Box sx={{ bgcolor: '#020617', pt: 15, pb: 10, borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <Container maxWidth="lg">
          <Grid container spacing={8} justifyContent="center" sx={{ mb: 10 }}>
            <Grid item xs={12} md={6}>
              <Typography variant="h4" sx={{ fontWeight: 900, mb: 4, letterSpacing: '-1px' }}>AI Resume Analyzer</Typography>
              <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 300, lineHeight: 1.8 }}>
                We believe in the power of AI to bridge the gap between talent and opportunity. 
                Built for the next generation of professionals.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6} sx={{ display: 'flex', justifyContent: {md: 'flex-end'}, alignItems: 'center' }}>
              <Stack direction="row" spacing={4}>
                <GitHub sx={{ fontSize: 40, cursor: 'pointer', opacity: 0.6, '&:hover': { opacity: 1, color: '#6366f1' } }} />
                <LinkedIn sx={{ fontSize: 40, cursor: 'pointer', opacity: 0.6, '&:hover': { opacity: 1, color: '#6366f1' } }} />
                <Twitter sx={{ fontSize: 40, cursor: 'pointer', opacity: 0.6, '&:hover': { opacity: 1, color: '#6366f1' } }} />
              </Stack>
            </Grid>
          </Grid>
          <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ opacity: 0.4 }}>
            © 2026 AI Resume Analyzer. Pure Intelligence.
          </Typography>
        </Container>
      </Box>
    </Box>
  )
}

export default Home

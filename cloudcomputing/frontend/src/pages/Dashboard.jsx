import { Box, Typography, Container, Grid, Card, CardContent, LinearProgress, List, ListItem, ListItemIcon, ListItemText, Divider, Chip, Stack, Paper, Button } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import { motion } from 'framer-motion'

const Dashboard = ({ data }) => {
  if (!data) {
    return (
      <Container maxWidth="md" sx={{ pt: 10, textAlign: 'center' }}>
        <Typography variant="h4">No analysis data found.</Typography>
        <Button component={RouterLink} to="/upload" sx={{ mt: 2 }} variant="contained">Go to Upload</Button>
      </Container>
    )
  }

  const {
    candidate_name = 'Candidate',
    email = 'No email provided',
    skills = [],
    experience_summary = 'No summary available.',
    education_summary = 'No summary available.',
    ats_score = 0,
    missing_skills = [],
    improvement_suggestions = [],
    matching_job_roles = [],
    interview_questions = []
  } = data

  const cardSpring = {
    type: "spring",
    stiffness: 260,
    damping: 20
  };

  return (
    <Container maxWidth="lg" sx={{ pt: 6, pb: 10 }}>
      <Box sx={{ mb: 6 }}>
        <motion.div initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={cardSpring}>
          <Typography variant="h3" gutterBottom sx={{ fontWeight: 900, letterSpacing: '-1px' }}>Analysis Results</Typography>
          <Typography variant="body1" color="text.secondary">Detailed breakdown for <strong>{candidate_name}</strong></Typography>
        </motion.div>
      </Box>

      <Grid container spacing={4}>
        {/* ATS Score - Pops from top */}
        <Grid item xs={12} md={4}>
          <motion.div initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ ...cardSpring, delay: 0.1 }} whileHover={{ scale: 1.05, rotate: 1 }}>
            <Card sx={{ height: '100%', p: 2, borderRadius: 8, background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', border: '1px solid #334155' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h6" color="text.secondary">ATS Match</Typography>
                <Typography variant="h2" sx={{ fontWeight: 900, my: 4, color: '#6366f1', textShadow: '0 0 20px rgba(99, 102, 241, 0.5)' }}>{ats_score}%</Typography>
                <LinearProgress variant="determinate" value={ats_score} sx={{ height: 12, borderRadius: 6 }} />
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Overview - Slides from right */}
        <Grid item xs={12} md={8}>
          <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ ...cardSpring, delay: 0.2 }}>
            <Card sx={{ height: '100%', borderRadius: 8, bgcolor: 'rgba(30, 41, 59, 0.7)', backdropFilter: 'blur(10px)' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom fontWeight={800}>👤 Overview</Typography>
                <Divider sx={{ mb: 2 }} />
                <Typography variant="body2" color="text.secondary" paragraph lineHeight={1.8}>{experience_summary}</Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Skills - Pops with stagger */}
        <Grid item xs={12} md={6}>
          <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ ...cardSpring, delay: 0.3 }}>
            <Card sx={{ height: '100%', borderRadius: 8 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom fontWeight={800}>✅ Top Skills</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {skills.map((s, i) => (
                    <motion.div key={i} whileHover={{ y: -5, scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Chip label={s} color="primary" sx={{ borderRadius: 2, fontWeight: 700 }} />
                    </motion.div>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Suggestions - Slides from bottom */}
        <Grid item xs={12} md={6}>
          <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ ...cardSpring, delay: 0.4 }}>
            <Card sx={{ height: '100%', borderRadius: 8 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom fontWeight={800}>💡 AI Insights</Typography>
                <List dense>
                  {improvement_suggestions.map((s, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + (i * 0.1) }}>
                      <ListItem sx={{ mb: 1, bgcolor: 'rgba(255,255,255,0.03)', borderRadius: 2 }}>
                        <ListItemText primary={s} />
                      </ListItem>
                    </motion.div>
                  ))}
                </List>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Questions - Cascading entrance */}
        <Grid item xs={12}>
          <Card sx={{ borderRadius: 8 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight={800}>❓ Interview Prep</Typography>
              <Grid container spacing={2}>
                {interview_questions.map((q, i) => (
                  <Grid item xs={12} md={6} key={i}>
                    <motion.div whileHover={{ scale: 1.02, x: 10 }} transition={{ type: "spring", stiffness: 300 }}>
                      <Paper sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.02)', borderLeft: '4px solid #6366f1', borderRadius: 2 }}>
                        <Typography variant="body2">{q}</Typography>
                      </Paper>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  )
}

export default Dashboard

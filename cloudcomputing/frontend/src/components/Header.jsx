import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import { Psychology } from '@mui/icons-material'

const Header = () => {
  return (
    <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid #334155' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Box component={RouterLink} to="/" sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
            <Psychology sx={{ mr: 1, color: 'primary.main', fontSize: '2rem' }} />
            <Typography variant="h6" component="div" sx={{ fontWeight: 700, letterSpacing: '-0.5px' }}>
              AI Resume Analyzer
            </Typography>
          </Box>
          <Box>
            <Button component={RouterLink} to="/" color="inherit">Home</Button>
            <Button component={RouterLink} to="/upload" variant="contained" sx={{ ml: 2 }}>Analyze Now</Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  )
}

export default Header

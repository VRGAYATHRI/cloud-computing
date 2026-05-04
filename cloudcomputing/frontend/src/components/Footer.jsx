import { Box, Typography, Container, Link } from '@mui/material'
const Footer = () => {
  return (
    <Box component="footer" sx={{ py: 4, mt: 'auto', borderTop: '1px solid #334155' }}>
      <Container maxWidth="lg">
        <Typography variant="body2" color="text.secondary" align="center">
          {'© '}
          {new Date().getFullYear()}
          {' AI Resume Analyzer. Powered by Azure AI.'}
        </Typography>
      </Container>
    </Box>
  )
}

export default Footer

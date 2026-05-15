import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';

function Footer() {
    return (
        <Box
            component="footer"
            sx={{
                borderTop: 1,
                borderColor: 'divider',
                pt: 2,
                mt: 4,
                mb: 2,
            }}
        >
            <Container maxWidth="lg">
                <Typography 
                    variant="caption" 
                    sx={{ 
                        textAlign: 'center',
                        display: 'block'
                    }}
                >
                    Сайт учебного назначения. Группа:{' '}
                    <Box component="span" sx={{ fontWeight: 'bold' }}>
                        Б9123-09.03.40 (1)
                    </Box>
                    . Разработчик:{' '}
                    <Box component="span" sx={{ fontWeight: 'bold' }}>
                        Николенко Артём
                    </Box>
                </Typography>
            </Container>
        </Box>
    );
}

export default Footer;
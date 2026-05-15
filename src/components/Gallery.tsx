import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import structures from "../data";

const imgData = structures.slice(0, 3);

const StyledImg = styled('img')(({ theme }) => ({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  display: 'block',
  borderRadius: theme.shape.borderRadius
}));

function Gallery() {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
        gridTemplateRows: { xs: 'auto', md: 'repeat(2, 220px)' },
        gap: 2, 
        width: { xs: '90%', md: '85%' },
        mx: 'auto',
        my: 3,
      }}
    >
      <StyledImg
        src={imgData[0].img}
        alt={imgData[0].title}
        sx={{
          gridRow: { xs: 'auto', md: '1 / 3' },
        }}
      />
      
      <StyledImg
        src={imgData[1].img}
        alt={imgData[1].title}
      />
      

      <StyledImg
        src={imgData[2].img}
        alt={imgData[2].title}
      />
    </Box>
  );
}

export default Gallery;
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import structures from '../data';
import CarCard from './CarCard';
import ArticleCard from './ArticleCard';

const cardData = structures.slice(6);
const cardsWithImage = [3, 5, 7];

function CarsContent() {
    return (
        <Container maxWidth="xl">
            <Grid container spacing={{ xs: 2, md: 2 }}>
                {cardData.map((item, index) => {
                    const hasImage = cardsWithImage.includes(index);
                    
                    if (hasImage) {
                        return (
                            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={index}>
                                <CarCard car={item} />
                            </Grid>
                        );
                    }
                    
                    return (
                        <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={index}>
                            <ArticleCard car={item} />
                        </Grid>
                    );
                })}
            </Grid>
        </Container>
    );
}

export default CarsContent;
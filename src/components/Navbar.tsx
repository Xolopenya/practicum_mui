import React, { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import { styled } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Drawer from '@mui/material/Drawer';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

interface ComponentProps {
    active: string; 
}

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexShrink: 0,
    borderRadius: `calc(${theme.shape.borderRadius}px + 8px)`,
    border: '1px solid',
    borderColor: theme.palette.divider,
    padding: '8px 12px',
    backgroundColor: theme.palette.background.paper,
}));

function Navbar({ active }: ComponentProps) {
    const [open, setOpen] = useState(false);

    const toggleDrawer = (newOpen: boolean) => () => {
        setOpen(newOpen);
    };

    const getMenuItemStyle = (pageId: string) => ({
        backgroundColor: active === pageId ? '#1976d2' : 'transparent',
        color: active === pageId ? 'white' : 'inherit',
        '&:hover': {
            backgroundColor: active === pageId ? '#1565c0' : '#bbdefb',
        },
    });

    return (
        <AppBar
            position="static"
            sx={{
                boxShadow: 0,
                bgcolor: 'transparent',
                mt: '28px',
            }}
        >
            <Container maxWidth="xl">
                <StyledToolbar>
                    <Typography variant="h6" sx={{ color: '#5d8aa8' }}>
                        Раритетные автомобили
                    </Typography>
                    <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
                        <Button variant={active === "1" ? "contained" : "text"} color="info" size="medium">
                            Главная
                        </Button>
                        <Button variant={active === "2" ? "contained" : "text"} color="info" size="medium">
                            Данные
                        </Button>
                        <Button variant={active === "3" ? "contained" : "text"} color="info" size="medium">
                            Дополнительно
                        </Button>
                        <Button variant={active === "4" ? "contained" : "text"} color="info" size="medium">
                            Справка
                        </Button>
                    </Box>
                    <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
                        <IconButton aria-label="Menu button" onClick={toggleDrawer(true)}>
                            <MenuIcon />
                        </IconButton>
                        <Drawer
                            anchor="top"// панель выезжает сверху
                            open={open} // привязываем к состоянию
                            onClose={toggleDrawer(false)}
                        >
                            <MenuList>
                                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                                    <IconButton onClick={toggleDrawer(false)}>
                                        <CloseRoundedIcon />
                                    </IconButton>
                                </Box>
                                <MenuItem onClick={toggleDrawer(false)} sx={getMenuItemStyle("1")}>
                                    Главная
                                </MenuItem>
                                <MenuItem onClick={toggleDrawer(false)} sx={getMenuItemStyle("2")}>
                                    Данные
                                </MenuItem>
                                <MenuItem onClick={toggleDrawer(false)} sx={getMenuItemStyle("3")}>
                                    Дополнительно
                                </MenuItem>
                                <MenuItem onClick={toggleDrawer(false)} sx={getMenuItemStyle("4")}>
                                    Справка
                                </MenuItem>
                            </MenuList>
                        </Drawer>
                    </Box>
                </StyledToolbar>
            </Container>
        </AppBar>
    );
}

export default Navbar;
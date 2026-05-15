import React from 'react';
import Navbar from "./components/Navbar";
import Gallery from "./components/Gallery";
import CircularGallery from "./components/CircularGallery";
import CarsContent from "./components/CarsContent";
import Footer from "./components/Footer";
import structures from "./data";

function App() {
    return (
        <div>
            <Navbar active="1" />
            <Gallery />
            <CircularGallery items={structures.slice(0, 3)} />
            <CarsContent />
            <Footer />
        </div>
    );
}

export default App;
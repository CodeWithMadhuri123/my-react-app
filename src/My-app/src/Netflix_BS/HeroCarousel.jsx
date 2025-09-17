import React from "react";
import Carousel from 'react-bootstrap/Carousel';

import legendofthebluesea from './assets/legendofthebluesea.jpg';
import vampirediaries from './assets/vampirediaries.jpg';
import SquidGame from './assets/SquidGame.jpg'
import CarouselItem from "react-bootstrap/esm/CarouselItem";
import CarouselCaption from "react-bootstrap/esm/CarouselCaption";

function HeroCarousel() {
    return(
        <Carousel fade interval={4000}>
            <Carousel.Item>
                <img className="d-block w-100" src={legendofthebluesea} alt="series" />
                </Carousel.Item>

                <Carousel.Item>
                <img className="d-block w-100" src={vampirediaries} alt="series" />
            </Carousel.Item>

            <Carousel.Item>
                <img className="d-block w-100" src={SquidGame} alt="series" />
                </Carousel.Item>
        </Carousel>
    )
}
export default HeroCarousel;
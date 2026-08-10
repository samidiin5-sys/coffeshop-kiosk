import { Carousel } from "flowbite-react";

import banner1 from "../assets/images/banner1.jpg";
import banner2 from "../assets/images/banner2.jpg";
import banner3 from "../assets/images/banner3.jpg";

export default function BannerCarousel() {
    return (
        <div className="h-64 md:h-96 rounded-2xl overflow-hidden shadow-lg">
            <Carousel slideInterval={3000}>
                <img
                    src={banner1}
                    alt="Banner 1"
                    className="w-full h-full object-cover"
                />

                <img
                    src={banner2}
                    alt="Banner 2"
                    className="w-full h-full object-cover"
                />

                <img
                    src={banner3}
                    alt="Banner 3"
                    className="w-full h-full object-cover"
                />
            </Carousel>
        </div>
    );
}
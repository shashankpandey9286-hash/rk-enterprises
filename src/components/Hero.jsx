import { useEffect, useState} from "react"
import slide1 from '../assets/slide1.jpeg'
import slide2 from '../assets/slide2.jpg'
import slide3 from '../assets/slide3.jpg'
import slide4 from '../assets/slide4.jpg'
import slide5 from '../assets/slide5.jpg'
import slide6 from '../assets/slide6.jpg'
import slide7 from '../assets/slide7.jpg'
import slide8 from '../assets/slide8.jpg'
import slide9 from '../assets/slide9.jpg'
import slide10 from '../assets/slide10.jpg'
import slide11 from '../assets/slide11.jpg'
import slide12 from '../assets/slide12.jpg'

function Hero(){
    const images = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8, slide9, slide10,
        slide11, slide12];
        const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex(prevIndex => (prevIndex + 1) % images.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [images.length]);

return(
    <div className = "body-section">
        <h1>Welcome To RK Enterprises</h1> <br/>
       <p className="tagline">Mazbooti Jo Bharose Ke Saath Mile.</p>

        <div className="slider">
        <img src={images[index]} alt="" />
      </div> 

     <div className="address">
  <p className="shop-address">
    Address: RK Enterprises, Around the corner from Sonal Lal Jha Shakuntala Devi Mahila Degree College
    <br />
    Gorakhpur Uttar Pradesh
  </p>
       </div>
    </div>

)
}
export default Hero
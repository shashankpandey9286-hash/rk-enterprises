import "./Products.css"
import { motion } from "framer-motion"
import { useState } from "react"
function Products() {
    const [selectedImg, setSelectedImg] = useState(null)

  const pipe = Object.values(
    import.meta.glob("../assets/pipe/*.{jpg,png,jpeg}", {eager: true})
  ).map(img => img.default)

  const paints = Object.values(
    import.meta.glob("../assets/paints/*.{jpg,png,jpeg}", {eager: true})
  ).map(paints => paints.default)

  const watertank = Object.values(
    import.meta.glob("../assets/watertank/*.{jpg,png,jpeg}", {eager: true})
  ).map(watertank => watertank.default)

  const waterproofing = Object.values(
    import.meta.glob("../assets/waterproofing/*.{jpg,png,jpeg}", { eager: true})
  ).map(waterproofing => waterproofing.default)

  const washbasin = Object.values(
    import.meta.glob("../assets/washbasin/*.{jpg,png,jpeg}", { eager: true})
  ).map(washbasin => washbasin.default)

  const motors = Object.values(
    import.meta.glob("../assets/motors/*.{jpg,png,jpeg}", { eager: true})
  ).map(motors => motors.default)

  const fans = Object.values(
    import.meta.glob("../assets/fans/*.{jpg,png,jpeg}", { eager: true})
  ).map(fans => fans.default)


  return (

    <div className = "product-page">
      <h1>Our Selling Products</h1>

      <div className= "category-section">
        <h1>Prince Pipes All Type of Pipes Are Available In The Store</h1>
        <div className = "image-row">
          {pipe.map((src, index) => (
            <img
  key={index}
  src={src}
  alt="pipe"
  onClick={() => setSelectedImg(src)}
/>
           
          ))}
        </div>
      </div>

      {selectedImg && (
  <div className="modal" onClick={() => setSelectedImg(null)}>
    <img src={selectedImg} className="modal-img" />
  </div>
)}

      <div className= "category-section">
        <h1>All Types Of Asian Paints Are Available In The Store</h1>
        <div className = "image-row">
          {paints.map((src, index) => (
            <img
  key={index}
  src={src}
  alt="paints"
  onClick={() => setSelectedImg(src)}
/>
           
          ))}
        </div>
      </div>

      {selectedImg && (
  <div className="modal" onClick={() => setSelectedImg(null)}>
    <img src={selectedImg} className="modal-img" />
  </div>
)}

      <div className= "category-section">
        <h1>WaterTanks</h1>
        <div className = "image-row">
           {watertank.map((src, index) => (
            <img
  key={index}
  src={src}
  alt="watertank"
  onClick={() => setSelectedImg(src)}
/>
           
          ))}
        </div>
      </div>

      {selectedImg && (
  <div className="modal" onClick={() => setSelectedImg(null)}>
    <img src={selectedImg} className="modal-img" />
  </div>
)}

       <div className= "category-section">
        <h1>Dr.Fixit WaterProofing </h1>
        <div className = "image-row">
          {waterproofing.map((src, index) => (
            <img
  key={index}
  src={src}
  alt="waterproofing"
  onClick={() => setSelectedImg(src)}
/>
           
          ))}
        </div>
      </div>

      {selectedImg && (
  <div className="modal" onClick={() => setSelectedImg(null)}>
    <img src={selectedImg} className="modal-img" />
  </div>
)}

       <div className= "category-section">
        <h1>New Designs Of Washbasin Are Available In The Store</h1>
        <div className = "image-row">
           {washbasin.map((src, index) => (
            <img
  key={index}
  src={src}
  alt="washbasin"
  onClick={() => setSelectedImg(src)}
/>
           
          ))}
        </div>
      </div>

      {selectedImg && (
  <div className="modal" onClick={() => setSelectedImg(null)}>
    <img src={selectedImg} className="modal-img" />
  </div>
)}

       <div className= "category-section">
        <h1>Crompton Motors Are Also Available</h1>
        <div className = "image-row">
           {motors.map((src, index) => (
            <img
  key={index}
  src={src}
  alt="motors"
  onClick={() => setSelectedImg(src)}
/>
           
          ))}
        </div>
      </div>

      {selectedImg && (
  <div className="modal" onClick={() => setSelectedImg(null)}>
    <img src={selectedImg} className="modal-img" />
  </div>
)}

       <div className= "category-section">
        <h1>Orient Fans All Type Of Fans Model Are Available </h1>
        <div className = "image-row">
           {fans.map((src, index) => (
            <img
  key={index}
  src={src}
  alt="fans"
  onClick={() => setSelectedImg(src)}
/>
           
          ))}
        </div>
      </div>

      {selectedImg && (
  <div className="modal" onClick={() => setSelectedImg(null)}>
    <img src={selectedImg} className="modal-img" />
  </div>
)}

      <div className = "last-section">
        <h1>For Getting More Information About Our Products, Please Contact Us</h1>
      </div>

    </div>
  )
}

export default Products

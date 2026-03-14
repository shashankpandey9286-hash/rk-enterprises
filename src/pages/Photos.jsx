import "./Photos.css"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
function Photos() {
  
    const [selectedIndex, setSelectedIndex] = useState(null)

  const photos = Object.values(
    import.meta.glob("../assets/photos/*.{jpg,png,jpeg}", { eager: true})
  ).map(photos => photos.default)

   useEffect(() => {
    if (selectedIndex === null) return

    const interval = setInterval(() => {
      setSelectedIndex(prev => 
        prev === photos.length - 1 ? 0 : prev + 1
      )
    }, 3000)

    return () => clearInterval(interval)

  }, [selectedIndex, photos.length])
  return (

    <div className = "photos-page">
      <h1>Our Gallery Photos</h1>

      <div className="gallery-grid">
        {photos.map((src, index) => (
          <img
            key={index}
            src={src}
            alt="photos"
             whileHover={{ scale: 1.05 }}
            onClick={() => setSelectedIndex(index)}
          />
        ))}
      </div>
        <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.img
              key={selectedIndex}
              src={photos[selectedIndex]}
              className="preview-img"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>
        )}
      </AnimatePresence>   

    </div>
    
  )
}

export default Photos

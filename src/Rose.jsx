import { motion } from "framer-motion";

const Rose = ({ isBlooming }) => {
  // Animation variants for the "drawing" effect
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { 
        duration: 3, 
        ease: "easeInOut",
        // Stagger children so the stem draws first, then petals
        when: "beforeChildren", 
        staggerChildren: 0.3 
      },
    },
  };

  const fillVariants = {
    hidden: { fillOpacity: 0 },
    visible: { 
      fillOpacity: 1, 
      transition: { duration: 2, delay: 3 } // Fills in with red after drawing finishes
    }
  };

  return (
    <div className="rose-container">
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 512 512"
        className="rose-svg"
        initial="hidden"
        animate={isBlooming ? "visible" : "hidden"}
      >
        {/* Stem */}
        <motion.path
          d="M256 512c0-50-20-80-20-150 0-40 10-60 20-100"
          stroke="#2ecc71"
          strokeWidth="6"
          fill="none"
          variants={pathVariants}
        />
        {/* Leaf Left */}
        <motion.path
          d="M245 350c-30-20-60 10-80 0 20-10 40-30 80-20"
          stroke="#27ae60"
          strokeWidth="4"
          fill="#2ecc71"
          variants={pathVariants}
        />
         {/* Leaf Right */}
         <motion.path
          d="M265 390c30-20 60 10 80 0-20-10-40-30-80-20"
          stroke="#27ae60"
          strokeWidth="4"
          fill="#2ecc71"
          variants={pathVariants}
        />

        {/* The Rose Petals (Simplified beautiful shape) */}
        <motion.g variants={fillVariants}>
            <motion.path
            d="M256 100c-60-80-160-20-120 60 30 60 120 160 120 160s90-100 120-160c40-80-60-140-120-60z"
            stroke="#c0392b"
            strokeWidth="4"
            fill="#e74c3c"
            variants={pathVariants}
            />
             {/* Inner detail for depth */}
             <motion.path
             d="M256 130c-20-30-60-10-40 30 20 40 40 40 40 0"
             stroke="#a93226"
             strokeWidth="3"
             fill="none"
             variants={pathVariants}
             />
        </motion.g>
      </motion.svg>
    </div>
  );
};

export default Rose;
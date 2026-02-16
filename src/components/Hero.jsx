// import { motion } from "framer-motion";
// import stadiumImg from "../assets/ball.webp";

// function Hero() {
//   return (
//     <section
//       className="h-screen bg-cover bg-center flex items-center justify-center relative"
//       style={{ backgroundImage: `url(${stadiumImg})` }}
//     >
//       {/* Dark overlay */}
//       <div className="absolute inset-0 bg-black/60"></div>

//       {/* Content */}
//       <div className="relative text-center max-w-3xl px-6">

//         <motion.h1
//           initial={{ opacity: 0, y: -40 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
//         >
//           Book Stadiums  
//           <br />
//           Effortlessly
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.3 }}
//           className="mb-10 text-lg md:text-xl opacity-80"
//         >
//           Find and reserve sports venues with a seamless experience.
//         </motion.p>

//         <motion.button
//           whileHover={{ scale: 1.08 }}
//           whileTap={{ scale: 0.95 }}
//           onClick={() =>
//             document
//               .getElementById("booking")
//               .scrollIntoView({ behavior: "smooth" })
//           }
//           className="bg-white text-blue-900 px-10 py-4 rounded-full font-bold text-lg shadow-2xl"
//         >
//           Start Booking
//         </motion.button>

//       </div>
//     </section>
//   );
// }

// export default Hero;








import { motion } from "framer-motion";
import stadiumImg from "../assets/ball.webp";

function Hero() {
  return (
    <section
      className="h-screen bg-cover bg-center flex items-center justify-center relative"
      style={{ backgroundImage: `url(${stadiumImg})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative text-center max-w-3xl px-6">

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-semibold tracking-wide leading-snug mb-5"
        >
          Book Stadiums  
          <br />
          With Ease
        </motion.h1>

        {/* Catchy lines 🔥 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-10 space-y-2"
        >
          <p className="text-base md:text-lg opacity-80">
            Play more. Plan less.
          </p>

          <p className="text-sm md:text-base opacity-60">
            Seamless stadium booking at your fingertips.
          </p>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() =>
            document
              .getElementById("booking")
              .scrollIntoView({ behavior: "smooth" })
          }
          className="bg-white text-blue-900 px-9 py-3 rounded-full font-bold text-base shadow-2xl"
        >
          Start Booking
        </motion.button>

      </div>
    </section>
  );
}

export default Hero;
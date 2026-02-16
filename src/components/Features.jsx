// import { motion } from "framer-motion";

// const features = [
//   {
//     title: "Simple Booking",
//     desc: "Reserve stadiums quickly without complicated steps.",
//   },
//   {
//     title: "Multiple Sports",
//     desc: "Choose from cricket, football, badminton and more.",
//   },
//   {
//     title: "Flexible Dates",
//     desc: "Book according to your preferred schedule.",
//   },
// ];

// function Features() {
//   return (
//     <section
//       id="features"
//       className="py-24 bg-gradient-to-b from-black/80 to-black text-center"
//     >
//       <h2 className="text-3xl md:text-4xl font-semibold mb-14">
//         Why Use Our Platform?
//       </h2>

//       <div className="flex flex-wrap justify-center gap-7">
//         {features.map((feature, index) => (
//           <motion.div
//             key={feature.title}
//             initial={{ opacity: 0, y: 40 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ delay: index * 0.2 }}
//             className="bg-white/90 text-gray-800 p-7 rounded-3xl w-72 shadow-2xl"
//           >
//             <h3 className="font-bold text-lg mb-2">
//               {feature.title}
//             </h3>
//             <p className="text-sm">{feature.desc}</p>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default Features;









// import { motion } from "framer-motion";

// const features = [
//   {
//     title: "Simple Booking",
//     desc: "Reserve stadiums quickly without complicated steps.",
//   },
//   {
//     title: "Multiple Sports",
//     desc: "Choose from cricket, football, badminton and more.",
//   },
//   {
//     title: "Flexible Dates",
//     desc: "Book according to your preferred schedule.",
//   },
// ];

// function Features() {
//   return (
//     <section id="features" className="py-24 bg-slate-100 text-center">

//       <h2 className="text-3xl md:text-4xl font-semibold mb-14 text-slate-800">
//         Why Use Our Platform?
//       </h2>

//       <div className="flex flex-wrap justify-center gap-7">
//         {features.map((feature, index) => (
//           <motion.div
//             key={feature.title}
//             initial={{ opacity: 0, y: 40 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ delay: index * 0.2 }}
//             className="bg-white p-7 rounded-3xl w-72 shadow-lg hover:shadow-xl transition"
//           >
//             <h3 className="font-bold text-lg mb-2 text-slate-800">
//               {feature.title}
//             </h3>
//             <p className="text-sm text-slate-600">
//               {feature.desc}
//             </p>
//           </motion.div>
//         ))}
//       </div>

//     </section>
//   );
// }

// export default Features;














// import { motion } from "framer-motion";
// import { FaBolt, FaFutbol, FaCalendarAlt } from "react-icons/fa";

// const features = [
//   {
//     icon: <FaBolt />,
//     title: "Instant Booking",
//     desc: "Book stadiums quickly without unnecessary delays.",
//   },
//   {
//     icon: <FaFutbol />,
//     title: "Multiple Sports",
//     desc: "Choose from various sports options easily.",
//   },
//   {
//     icon: <FaCalendarAlt />,
//     title: "Flexible Dates",
//     desc: "Schedule your games at your convenience.",
//   },
// ];

// function Features() {
//   return (
//     <section id="features" className="py-24 bg-white text-center">

//       <h2 className="text-3xl md:text-4xl font-semibold mb-16 text-gray-800">
//         Why Use Our Platform?
//       </h2>

//       <div className="flex flex-wrap justify-center gap-12">

//         {features.map((feature, index) => (
//           <motion.div
//             key={feature.title}
//             initial={{ opacity: 0, y: 40 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ delay: index * 0.2 }}
//             className="max-w-xs"
//           >
//             {/* ICON 🔥 */}
//             <div className="text-4xl text-blue-900 mb-4 flex justify-center">
//               {feature.icon}
//             </div>

//             {/* TITLE */}
//             <h3 className="font-semibold text-lg mb-2 text-gray-800">
//               {feature.title}
//             </h3>

//             {/* DESCRIPTION */}
//             <p className="text-sm text-gray-500 leading-relaxed">
//               {feature.desc}
//             </p>
//           </motion.div>
//         ))}

//       </div>
//     </section>
//   );
// }

// export default Features;














import { motion } from "framer-motion";
import { FaBolt, FaFutbol, FaCalendarAlt } from "react-icons/fa";

const features = [
  {
    icon: <FaBolt />,
    title: "Instant Booking",
    desc: "Book stadiums quickly without unnecessary delays.",
  },
  {
    icon: <FaFutbol />,
    title: "Multiple Sports",
    desc: "Choose from various sports options easily.",
  },
  {
    icon: <FaCalendarAlt />,
    title: "Flexible Dates",
    desc: "Schedule your games at your convenience.",
  },
];

function Features() {
  return (
    <section id="features" className="py-28 bg-white text-center">

      <h2 className="text-3xl md:text-5xl font-semibold mb-20 text-gray-800">
        Why Use Our Platform?
      </h2>

      <div className="flex flex-wrap justify-center gap-14">

        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="max-w-xs"
          >
            <div className="text-5xl text-blue-900 mb-5 flex justify-center">
              {feature.icon}
            </div>

            <h3 className="font-semibold text-lg mb-3 text-gray-800">
              {feature.title}
            </h3>

            <p className="text-sm text-gray-500 leading-relaxed">
              {feature.desc}
            </p>
          </motion.div>
        ))}

      </div>
    </section>
  );
}

export default Features;
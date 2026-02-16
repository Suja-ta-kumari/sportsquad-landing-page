import stadiumImg from "../assets/stadium.jpg";

function BookingForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Booking submitted!");
  };

  return (
    <section
      id="booking"
      className="py-28 bg-cover bg-center relative"
      style={{ backgroundImage: `url(${stadiumImg})` }}
    >
      {/* DARK OVERLAY 🔥 */}
      <div className="absolute inset-0 bg-black/75"></div>

      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center px-6 text-white">

        {/* LEFT → CONTENT + FORM 🔥 */}
        <div>

          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Ready to Play?
          </h2>

          <p className="text-sm md:text-base opacity-70 mb-10">
            Book premium sports stadiums with ease and enjoy a seamless experience.
          </p>

          {/* FORM 😎🔥 */}
          <form
            onSubmit={handleSubmit}
            className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl flex flex-col gap-4"
          >
            <input
              type="text"
              placeholder="Enter your name"
              className="p-3 rounded-lg text-black focus:ring-2 focus:ring-white outline-none"
              required
            />

            <select
              className="p-3 rounded-lg text-black focus:ring-2 focus:ring-white outline-none"
              required
            >
              <option value="">Select sport</option>
              <option>Cricket</option>
              <option>Football</option>
              <option>Badminton</option>
            </select>

            <input
              type="date"
              className="p-3 rounded-lg text-black focus:ring-2 focus:ring-white outline-none"
              required
            />

            <button
              className="bg-white text-blue-900 py-3 rounded-lg font-bold mt-2 hover:scale-105 transition"
            >
              Submit Booking
            </button>
          </form>

        </div>

        {/* RIGHT → DECORATIVE CONTENT 😏🔥 */}
        <div className="hidden md:block">

          <div className="space-y-4">

            <div>
              <p className="text-sm mb-1">Fast Booking</p>
              <div className="w-full bg-white/20 h-2 rounded-full">
                <div className="bg-yellow-400 h-2 rounded-full w-[85%]"></div>
              </div>
            </div>

            <div>
              <p className="text-sm mb-1">User Experience</p>
              <div className="w-full bg-white/20 h-2 rounded-full">
                <div className="bg-yellow-400 h-2 rounded-full w-[90%]"></div>
              </div>
            </div>

            <div>
              <p className="text-sm mb-1">Flexibility</p>
              <div className="w-full bg-white/20 h-2 rounded-full">
                <div className="bg-yellow-400 h-2 rounded-full w-[80%]"></div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default BookingForm;
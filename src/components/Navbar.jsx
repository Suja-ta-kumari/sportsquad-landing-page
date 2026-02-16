function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/40 backdrop-blur-md z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="font-bold text-lg">Sportsquad</h1>

        <div className="flex gap-6 text-sm">
          <a href="#" className="hover:text-gray-300">Home</a>
          <a href="#features" className="hover:text-gray-300">Features</a>
          <a href="#booking" className="hover:text-gray-300">Book</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
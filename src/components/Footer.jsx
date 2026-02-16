function Footer() {
  return (
    <footer className="bg-black text-white py-10 mt-10">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h3 className="text-lg font-semibold mb-2">
          Sportsquad
        </h3>

        <p className="text-sm opacity-60 mb-4">
          Seamless sports stadium booking platform
        </p>

        <div className="flex justify-center gap-6 text-sm opacity-70">
          <a href="#" className="hover:opacity-100">Privacy</a>
          <a href="#" className="hover:opacity-100">Terms</a>
          <a href="#" className="hover:opacity-100">Contact</a>
        </div>

        <p className="text-xs opacity-40 mt-6">
          © 2026 Sportsquad. All rights reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;
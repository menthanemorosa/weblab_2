function Header() {
  return (
    <header className="bg-slate-900 text-white py-10 px-4 text-center border-b-4 border-sky-500 shadow-lg">
      <div className="max-w-4xl mx-auto">
        <img
          src="/profile.jpg"
          alt="Vladyslav"
          className="w-32 h-32 rounded-full border-4 border-sky-500 mb-4 object-cover shadow-md mx-auto"
        />
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-2">
          Vladyslav Shekhovtsov
        </h1>
        <p className="text-xl text-sky-400 font-medium mb-3">
          Cybersecurity Student & Web Developer
        </p>
        <p className="text-slate-300 text-sm">
          Email: <a href="mailto:shehovtsovvl@gmail.com" className="text-sky-400 hover:underline">shehovtsovvl@gmail.com</a> | {" "}
          <a href="https://github.com/menthanemorosa" target="_blank" rel="noreferrer" className="text-sky-400 hover:underline font-semibold">GitHub</a> | {" "}
          <a href="https://www.instagram.com/menthanemorosa/" target="_blank" rel="noreferrer" className="text-sky-400 hover:underline font-semibold">Instagram</a> | {" "}
          <a href="https://boxd.it/dXtNn" target="_blank" rel="noreferrer" className="text-sky-400 hover:underline font-semibold">Letterboxd</a> | {" "}
          <a href="https://steamcommunity.com/profiles/76561199371589451/" target="_blank" rel="noreferrer" className="text-sky-400 hover:underline font-semibold">Steam</a>
        </p>
      </div>
    </header>
  );
}

export default Header;
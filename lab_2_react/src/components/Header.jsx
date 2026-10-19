function Header() {
  return (
    <header className="bg-slate-900 text-white py-10 px-4 text-center border-b-4 border-sky-500 shadow-lg">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-2">
          Vladyslav Shekhovtsov
        </h1>
        <p className="text-xl text-sky-400 font-medium mb-3">
          Cybersecurity Student & Web Developer
        </p>
        <p className="text-slate-300 text-sm">
          Email: <a href="mailto:shehovtsovvl@gmail.com" className="text-sky-400 hover:underline">shehovtsovvl@gmail.com</a> |
          GitHub: <a href="https://github.com/menthanemorosa" target="_blank" rel="noreferrer" className="text-sky-400 hover:underline font-semibold">profile</a>
        </p>
      </div>
    </header>
  );
}

export default Header;
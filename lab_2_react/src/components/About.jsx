function About() {
  return (
    <section className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 hover:shadow-xl transition-shadow duration-300">
      <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b-2 border-slate-100 pb-2 flex items-center gap-2">
        🛡️ About me
      </h2>
      <p className="text-slate-600 leading-relaxed mb-3">
        Cybersecurity student learning web programming.
      </p>
      <p className="text-slate-500 text-sm leading-relaxed">
        Focusing on secure coding practices, modern frontend development, and web application security.
      </p>
    </section>
  );
}

export default About;
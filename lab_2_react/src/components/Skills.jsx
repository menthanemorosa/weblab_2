import { useState } from 'react';

function Skills() {
  const [searchTerm, setSearchTerm] = useState('');
  const skillsList = ["HTML5 / CSS3", "JavaScript", "Git / GitHub", "Cybersecurity Basics", "Microsoft Services", "Machine Learning", "SQL", "Photoshop", "Adobe Premier"];

  const filteredSkills = skillsList.filter(skill =>
    skill.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 hover:shadow-xl transition-shadow duration-300">
      <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b-2 border-slate-100 pb-2 flex items-center gap-2">
        ⚡ Skills
      </h2>

      {/* Працюючий інтерактивний пошук */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Find skill..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {filteredSkills.map((skill, index) => (
          <span
            key={index}
            className="bg-slate-100 text-slate-800 text-sm font-semibold px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-all cursor-default hover:scale-105 transform"
          >
            {skill}
          </span>
        ))}
        {filteredSkills.length === 0 && (
          <p className="text-xs text-slate-400">No skills found</p>
        )}
      </div>
    </section>
  );
}

export default Skills;
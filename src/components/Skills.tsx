import React from 'react';

const Skills = () => {
  // Updated skill categories and lists to match the design image
  const skillCategories = [
    {
      title: 'Frontend',
      skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'JavaScript ES6+']
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Python', 'Express.js', 'FastAPI', 'REST APIs', 'Django', 'Flask', 'JWT / OAuth']
    },
    {
      title: 'Database',
      skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase', 'Supabase', 'Mongoose']
    },
    {
      title: 'Tools & DevOps',
      skills: ['Git', 'Docker', 'Shell scripting', 'Vercel', 'Netlify', 'GitHub Actions CI/CD', 'Linux', 'Kubernetes']
    },
    {
      title: 'Design & UI/UX',
      skills: ['Figma', 'Color Theory', 'Photoshop', 'Responsive Design', 'User Experience', 'Wireframing', 'Prototyping', 'Design Systems']
    },
    {
      title: 'Other',
      skills: ['API Integration', 'Artificial Intelligence','Performance Optimization', 'SEO', 'Machine Learning', 'Documentation', 'Cyber Secuirty']
    }
  ];

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 bg-portfolio-bg-light text-portfolio-text px-4 sm:px-8 md:px-16"
    >
      <div className="max-w-7xl mx-auto">
        {/* Main Section Heading and Sub-text - Adjusted color split */}
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 animate-fade-in">
          <span className="text-portfolio-text">Skills</span>{' '}
          <span className="text-portfolio-accent">& Technologies</span>
        </h2>
        <p className="text-lg text-portfolio-text-light text-center mb-12 max-w-2xl mx-auto animate-fade-in delay-100">
          I'm constantly learning and staying up-to-date with the latest technologies and best
          practices in web development.
        </p>

        {/* Skill Categories Grid - Adjusted for 2 columns on md, 3 on lg */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="bg-portfolio-bg rounded-xl shadow-xl p-8 border border-portfolio-accent/15
                         transform hover:-translate-y-2 transition duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Heading of the block in white color - text-center applied */}
              <h3 className="text-2xl font-bold text-portfolio-text mb-6 text-center">
                {category.title}
              </h3>
              {/* Skills as tags - flex flex-wrap and justify-center applied */}
              <div className="flex flex-wrap justify-center gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-block bg-portfolio-bg-light text-white
                               px-4 py-2 rounded-lg text-base font-medium border border-portfolio-accent/15
                               hover:bg-portfolio-accent hover:text-white transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

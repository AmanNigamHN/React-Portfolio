import { GraduationCap } from "lucide-react";

const education = [
  {
    university: "Dr. APJ Abdul Kalam Technical University (A.K.T.U)",
    college: "Axis Institute Of Technology And Management",
    degree: "Bachelor of Technology (B.Tech)",
    course: "Computer Science And Engineering",
    year: "2021 - 2025",
  },
  {
    university: "Uttar Pradesh Board (U.P Board)",
    college: "Stepping Stones Intermediate College",
    degree: "Intermediate (12th)",
    course: "Science (PCM)",
    year: "2019 - 2020",
  },
  {
    university: "Uttar Pradesh Board (U.P Board)",
    college: "Stepping Stones Intermediate College",
    degree: "High School (10th)",
    course: "Science",
    year: "2017 - 2018",
  },
];

export const Education = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Education
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 animate-fade-in animation-delay-100 text-primary">
            Academic{" "}
            <span className="font-serif italic text-white font-normal">
              background
            </span>
          </h2>
        </div>

        {/* Education Cards */}
        <div className="max-w-3xl space-y-8">
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="relative glass p-6 md:p-8 rounded-3xl animate-fade-in animation-delay-200 border-highlight/40 hover:border-primary/80"
            >
              {/* Icon */}
              <div className="absolute left-4 top-6 w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-primary-foreground" />
              </div>

              <div className="left-10 px-20 items-center justify-center">

                {/* Year */}
                <span className="text-sm text-highlight">
                    {edu.year}
                </span>

                {/* Degree */}
                <h3 className="text-xl font-semibold mt-2">
                    {edu.degree}
                </h3>

                {/* Course */}
                <p className="text-primary">
                    {edu.course}
                </p>

                {/* College */}
                <p className="mt-2 text-sm">
                    {edu.college}
                </p>

                {/* University */}
                <p className="text-sm text-primary mt-2">
                    {edu.university}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

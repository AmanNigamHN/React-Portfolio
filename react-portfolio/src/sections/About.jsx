import { Code2, Lightbulb, Rocket, Users } from "lucide-react";


const highlights = [
    {
        icon: Code2,
        title: "Clean Code",
        description: "Writing Maintainable, scalable code that stands the test of time.",
    },

    {
        icon: Rocket,
        title: "Performance",
        description: "Optimizing for speed and delivering lightning-fast user experience.",
    },

    {
        icon: Users,
        title: "Collaboration",
        description: "Working Closely with Teams to bring ideas to Life.",
    },

    {
        icon: Lightbulb,
        title: "Innovation",
        description: "Staying ahead with the latest technologies and best practices.",
    },
];


export const About = () => {
    return (
        <section id = "about" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Column */}
                    <div  className="space-y-8">
                        <div className="animate-fade-in">
                            <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">About Me</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
                            Building the skills,  
                            <span className="font-serif italic font-normal text-white"> {""}
                                one component at a time.
                            </span>
                        </h2>

                        <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200 text-justify">
                            <p>
                                My journey in software engineering has been driven by curiosity and a continuous desire to improve. I actively work on strengthening my technical skills through hands-on development, problem-solving, and learning modern technologies used in today’s software industry. I value clean code, logical thinking, and structured problem-solving, and I always aim to write solutions that are both efficient and maintainable.
                            </p>

                            <p>
                                I am particularly interested in web development and software design, where I can combine technical logic with creativity to build meaningful digital experiences. I enjoy collaborating with others, learning from feedback, and adapting quickly to new tools and environments. I believe that consistent learning and practical exposure are key to becoming a strong software engineer.
                            </p>

                            <p>
                                Beyond technical skills, I bring a disciplined work ethic, a problem-solving mindset, and a strong willingness to learn. I approach challenges with patience and clarity, breaking complex problems into manageable solutions. I am comfortable working independently as well as in team environments and always strive to communicate ideas clearly. My goal is to continuously evolve as a software engineer, contribute to impactful projects, and create solutions that are both technically sound and meaningful for users and organizations.
                            </p>

                            <p>
                                Currently, I am seeking opportunities where I can contribute my skills, grow professionally, and work with a team that values innovation, quality, and continuous improvement. I am motivated, detail-oriented, and committed to building a strong career in software engineering.
                            </p>
                        </div>

                        <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
                            <p className="text-lg font-medium italic text-foreground">
                                "I Love to create digital experiences that are not just functional, but truly delightful, interesting - products that users love to use and developers love to maintain everytime."
                            </p>
                        </div>
                    </div>

                    {/* Right Column - Highlights */}
                    <div className="grid sm:grid-cols-2 gap-6">
                        {highlights.map((item, idx) => (
                            <div key={idx} className="glass p-6 rounded-2xl animate-fade-in" style={{animationDelay: `${(idx + 1) * 100 }ms`}}>
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                                    <item.icon className="w-6 h-6 text-primary"/>
                                </div>
                                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                                <p className="text-sm text-muted-foreground">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
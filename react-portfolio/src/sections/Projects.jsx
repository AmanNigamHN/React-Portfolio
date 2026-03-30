import { ArrowUpRight, Github } from "lucide-react";
import {AnimatedBorderButton} from "@/components/AnimatedBorderButton"

const projects = [
    {
        title: "EmpowerFit: AI Based Web Application",
        description: "An AI based fitness diet plans, diet, exercises recommendation system as per your weight and others daily plans creation andexercises for any disease.",
        // image: "/Projects Image/Project1.png",
        tags: ["React", "Tailwind CSS", "Typescrript", "NodeJS", "ShadcnUI"],
        link: "https://github.com/AmanNigamHN",
        Github: "https://github.com/AmanNigamHN",
    },

    {
        title: "Restaurant Web Interface",
        description: "A first look of an website created an home page with sliding bar consist their menu, socila media links, and etc.",
        // image: "/Projects Image/Project2.png",
        tags: ["Next.js", "Stripe", "PostgreSQL",  "Tailwind"],
        link: "https://github.com/AmanNigamHN",
        Github: "https://github.com/AmanNigamHN",
    },

    {
        title: "AI Writing Assistant",
        description: "An intelligent writing tool powered by GPT-4, helping users create better content faster.",
        // image: "/Projects Image/Project3.png",
        tags: ["React", "OpenAI", "Python", "FastAPI"],
        link: "#",
        Github: "#",
    },

    {
        title: "Spotify Interface Clone & Tribute page",
        description: "A collabortive tribute page for an someone and spotify interface clone consist of music player , playlist, profile section.",
        // image: "/Projects Image/Project4.png",
        // tags: ["Next.js", "Socket.io", "MongoDB", "Redis"],
        tags: ["HTML5", "CSS3", "Bootstrap", "JavaScript"],
        link: "#",
        Github: "#",
    },
];


export const Projects = () => {
    return (
        <section id = "projects" className="py-24 relative overflow-hidden">
            {/* Bg Glows */}
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
            <div className="container mx-auto px-6 relative z-10">

                {/* Section Header */}
                <div className="text-center mx-auto max-w-3xl mb-16">
                    <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">Featured Work</span>
                    <h2 className="text-4xl md:text-5xl font-bold mmt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
                        Projects that
                        <span className="font-serif italic font-normal text-white">
                            {" "} make an impact.</span>
                    </h2>
                    <p className="text-muted-foreground animate-fade-in animation-delay-200">
                        A selection of my recent  work, from complex web applications to innovative tools that solve real-world probllems.
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, idx) => (
                        <div key={idx} 
                            className="group glass rounded-2xl     overflow-hidden animate-fade-in md:row-span-1" style={{animationDelay: `${(idx + 1) * 100 }ms`}}
                        >
                            {/* image */}
                            <div className="relative overflow-hidden aspect-video">
                                {/* <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" /> */}
                                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60"/>

                                {/* Overlay Links */}
                                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <a href={project.link} className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all">
                                        <ArrowUpRight className="w-5 h-5" />
                                    </a>
                                    <a href={project.Github} className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all">
                                        <Github className="w-5 h-5" />
                                    </a>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 space-y-4">
                                <div className="flex items-start justify-between">
                                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{project.title}</h3>
                                    <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"/>
                                </div>
                                <p className="text-muted-foreground text-sm">{project.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag, tagIdx) => (
                                    <span key={tagIdx} className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View All CTA */}
                <div className="text-center mt-12 animate-fade-in animation-delay-500">
                    <AnimatedBorderButton>
                        View All Projects
                        <ArrowUpRight className="w-5 h-5" />
                    </AnimatedBorderButton>
                </div>
            </div>
        </section>
    );
};
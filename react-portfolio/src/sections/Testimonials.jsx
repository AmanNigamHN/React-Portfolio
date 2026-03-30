import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";

const testimonials = [
    {
        quote: "Aman demonstrates strong problem-solving skills and a clear understanding of software engineering fundamentals. He approaches tasks with focus and delivers clean, well-structured solutions. His willingness to learn and improve makes him a valuable team member.",
        author: "Param",
        role: "Project Mentor",
        avatar: "P",
    },

    {
        quote: "Working with Aman was a great experience. He is disciplined, detail-oriented, and committed to writing efficient code. He communicates clearly and adapts quickly to feedback, which helped projects move forward smoothly.",
        author: "Sundari",
        role: "Team Lead",
        avatar: "S",
    },

    {
        quote: "Aman has a solid foundation and a positive attitude toward challenges. He takes ownership of his work and consistently looks for better ways to solve problems. His dedication and curiosity truly stand out.",
        author: "Saumya",
        role: "Senior",
        avatar: "A",
    },

    {
        quote: "Aman combines technical knowledge with a professional work ethic. He is reliable, organized, and always eager to take on new responsibilities. His approach to learning and development is impressive.",
        author: "Abhay",
        role: "Supervisor",
        avatar: "A",
    },

    {
        quote: "What sets Aman apart is his commitment to growth and quality. He approaches every task thoughtfully and ensures that his work meets high standards. He would be an excellent addition to any engineering team.",
        author: "Harshit",
        role: "Colleague",
        avatar: "H"
    },
]

export const Testimonials = () => {
    const [activeIdx, setActiveIdx] = useState(0);

        const next = () => {
            setActiveIdx((prev) => (prev + 1) % testimonials.length);
        };

        const previous = () => {
            setActiveIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
        };

    return (
        <section id="testimonials" className="py-24 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

            <div className="container mx-auto px-6 relative z-10">

                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">

                    <span className="text-primary text-sm font-medium tracking-wider uppercase animate-fade-in">
                        What People Say
                    </span>

                    <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-primary">
                        Kind words from {""}
                        <span className="font-serif italic font-normal text-white">
                            Experience people
                        </span>
                    </h2>
                </div>

                {/* Testimonial Carousel */}
                <div className="max-w-4xl mx-auto">
                    <div className="relative">
                        {/* Main Testimonial */}
                        <div className="glass p-8 rounded-3xl md:p-12 glow-border animate-fade-in animation-delay-200">
                            <div className="absolute -top-4 left-8 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                                <Quote className="w-6 h-6 text-primary-foreground"/>
                            </div>

                            <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-8 pt-4">
                                "{testimonials[activeIdx].quote}"
                            </blockquote>

                            <div className="flex items-center gap-4">
                                {/* {testimonials.avatar.length === 1 ? ( */}
                                    <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center text-xl font-semibold text-primary">
                                        {testimonials[activeIdx].avatar}
                                    </div>
                                {/* ) : (
                                   <img
                                        src={testimonials[0].avatar}
                                        alt={testimonials[0].author}
                                        className="w-14 h-14 rounded-full object-cover ring-2 ring-primary/20"
                                    />
                                )} */}

                                <div>
                                    <div className="font-semibold">{testimonials[activeIdx].author}</div>
                                    <div className="text-sm text-muted-foreground">{testimonials[activeIdx].role}</div>
                                </div>
                            </div>
                        </div>

                        {/* Testimonials Navigation */}
                        <div className="flex items-center justify-center gap-4 mt-8">
                            <button className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all" onClick={previous}>
                                <ChevronLeft />
                            </button>

                            <div className="flex gap-2">
                                {testimonials.map((_, idx) => (
                                    <button onClick={() => setActiveIdx(idx)} className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === activeIdx ? "w-8 bg-primary" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"}`}/>
                                ))}
                            </div>

                            <button 
                                onClick={next}
                                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all">
                                <ChevronRight />
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};
import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center ">
      <div className="max-w-3xl text-center space-y-4">
        <h1 className="text-3xl font-bold text-indigo-400">About ChatApp</h1>
        <p className="text-zinc-300 text-lg leading-relaxed">
          ChatApp is a sleek and intelligent chat interface powered by Gemini AI.  
          It’s built with modern technologies like <span className="text-indigo-400">React</span> and <span className="text-indigo-400">Tailwind CSS</span> to offer a fast, clean, and intuitive chatting experience.
        </p>
        <p className="text-zinc-400">
          Whether you’re asking questions, brainstorming ideas, or experimenting with AI,  
          ChatApp is designed to keep things simple and productive.
        </p>
      </div>
    </div>
  );
};

export default About;

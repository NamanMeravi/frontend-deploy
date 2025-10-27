import React, { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! (You can connect this to backend later)");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-8">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-8 rounded-2xl shadow-lg w-full max-w-md space-y-4 border border-zinc-800"
      >
        <h1 className="text-3xl font-bold text-center text-indigo-400">
          Contact Us
        </h1>

        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your Name"
          className="w-full bg-zinc-800 rounded-md p-3 outline-none focus:ring-2 focus:ring-indigo-500"
          required
        />

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Your Email"
          className="w-full bg-zinc-800 rounded-md p-3 outline-none focus:ring-2 focus:ring-indigo-500"
          required
        />

        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Your Message"
          rows="4"
          className="w-full bg-zinc-800 rounded-md p-3 outline-none focus:ring-2 focus:ring-indigo-500"
          required
        ></textarea>

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 transition rounded-md py-2 font-semibold"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;

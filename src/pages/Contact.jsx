import { useState, useMemo } from "react";
import LoadingSpinner from "../components/LoadingSpinner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const contactInfo = useMemo(
    () => [
      { label: "Email", value: "support@ministore.com" },
      { label: "Phone", value: "+1 (234) 567-890" },
      { label: "Address", value: "123 Main Street, New York, USA" },
    ],
    []
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      alert("Message sent successfully!");
      setLoading(false);
      setForm({ name: "", email: "", message: "" });
    }, 1500);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <section className="max-w-6xl mx-auto p-6 md:p-10">
      <h1 className="text-3xl font-bold mb-4 text-center">Contact Us</h1>
      <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
        Have questions, feedback, or business inquiries? We’d love to hear from you.
      </p>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition space-y-4"
        >
          <div>
            <label className="block text-sm font-semibold mb-1">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Message</label>
            <textarea
              name="message"
              rows="4"
              placeholder="Your Message..."
              value={form.message}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-black resize-none"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
          >
            Send Message
          </button>
        </form>

        {/* Contact Info */}
        <div className="flex flex-col justify-center bg-gray-50 p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-4">Get in Touch</h2>
          <p className="text-gray-600 mb-4">
            Our support team is available 24/7 to assist you with any inquiries.
          </p>
          <ul className="space-y-2">
            {contactInfo.map((info) => (
              <li key={info.label}>
                <span className="font-semibold">{info.label}:</span> {info.value}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Contact;

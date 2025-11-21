import { useMemo } from "react";
import LoadingSpinner from "../components/LoadingSpinner";

const About = () => {
  // Memoized team data to avoid unnecessary re-creation on re-render
  const teamMembers = useMemo(
    () => [
      {
        name: "Emma Johnson",
        role: "Founder & CEO",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
      },
      {
        name: "Liam Brown",
        role: "Marketing Director",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
      },
      {
        name: "Sophia Wilson",
        role: "Product Manager",
        image: "https://randomuser.me/api/portraits/women/68.jpg",
      },
    ],
    []
  );

  const values = useMemo(
    () => [
      {
        icon: "💡",
        title: "Innovation",
        desc: "We continuously explore new ideas and technologies to bring innovative solutions to our customers.",
      },
      {
        icon: "🤝",
        title: "Customer Trust",
        desc: "Your satisfaction is our top priority — we build trust through transparency, quality, and care.",
      },
      {
        icon: "🌍",
        title: "Sustainability",
        desc: "We’re committed to eco-friendly practices and products that contribute to a sustainable future.",
      },
    ],
    []
  );

  return (
    <section className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800 animate-fadeIn">
        About MiniStore
      </h1>
      <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed animate-fadeIn delay-100">
        Welcome to <span className="font-semibold">MiniStore</span> — your go-to
        destination for smart gadgets, stylish watches, and cutting-edge
        technology. We believe in offering products that blend innovation,
        design, and quality at affordable prices.
      </p>

      {/* Intro Section */}
      <div className="grid md:grid-cols-2 gap-10 items-center mb-16 animate-slideUp delay-200">
        <img
          src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f"
          alt="About MiniStore"
          loading="lazy"
          className="rounded-xl shadow-md w-full object-cover h-80 hover:scale-[1.02] transition-transform duration-500"
        />
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            Who We Are
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            MiniStore was founded with a simple mission — to make technology more
            accessible and enjoyable for everyone. From premium smartwatches to
            high-performance smartphones, we bring you the latest tech innovations
            from trusted brands around the world.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Our team is passionate about providing exceptional service and helping
            our customers find the right products that fit their lifestyle.
          </p>
        </div>
      </div>

      {/* Values Section */}
      <div className="text-center mb-12 animate-fadeIn delay-300">
        <h2 className="text-2xl font-semibold mb-8 text-gray-800">
          Our Values
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              style={{
                animation: `fadeInUp 0.6s ease ${index * 0.15}s forwards`,
                opacity: 0,
              }}
            >
              <h3 className="text-lg font-semibold mb-2 text-gray-800">
                {value.icon} {value.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {value.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="text-center animate-fadeIn delay-400">
        <h2 className="text-2xl font-semibold mb-8 text-gray-800">
          Meet Our Team
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={member.name}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex flex-col items-center"
              style={{
                animation: `fadeInUp 0.6s ease ${index * 0.15}s forwards`,
                opacity: 0,
              }}
            >
              <img
                src={member.image}
                alt={member.name}
                loading="lazy"
                className="w-24 h-24 rounded-full mb-4 object-cover ring-2 ring-gray-100 hover:ring-blue-500 transition-all duration-300"
              />
              <h3 className="text-lg font-semibold text-gray-800">
                {member.name}
              </h3>
              <p className="text-gray-600 text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Animations */}
      <style>{`
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .animate-fadeIn {
          opacity: 0;
          animation: fadeIn 0.8s ease forwards;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .animate-slideUp {
          opacity: 0;
          animation: slideUp 0.8s ease forwards;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
      `}</style>
    </section>
  );
};

export default About;

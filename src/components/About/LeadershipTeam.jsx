import React from "react";

const teams = [
  { name: "John Smith" },
  { name: "Sarah Johnson" },
  { name: "Michael Brown" },
];

export default function LeadershipTeam() {
  const getInitials = (name) => {
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto text-center px-4">
        <h2
          style={{ letterSpacing: "0.3em" }}
          className="text-sm font-bold mb-2 text-green-600 uppercase"
        >
          Board of Directors
        </h2>
        <p className="text-gray-900 mb-12 text-2xl md:text-4xl font-bold">
          Leadership Team
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {teams.map((person, i) => (
            // IMPORTANT: `group` on parent so child can use `group-hover:...`
            <div
              key={i}
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col items-center border-2 border-transparent hover:border-blue-500"
            >
              {/* The rotating circle */}
              <div
                className={
                  // must include `transform` + transition utilities
                  "w-36 h-36 rounded-full bg-green-300  flex items-center justify-center text-white text-5xl font-bold mb-4 border  " +
                  "transform transition-transform duration-500 ease-in-out transform-gpu group-hover:rotate-360 group-hover:bg-green-800"
                }
                aria-hidden="true"
              >
                {getInitials(person.name)}
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mt-2">
                {person.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

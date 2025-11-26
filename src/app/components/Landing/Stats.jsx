export default function Stats() {
    const stats = [
      { value: "15K+", label: "Students" },
      { value: "75%", label: "Total success" },
      { value: "35", label: "Main questions" },
      { value: "26", label: "Chief experts" },
      { value: "16", label: "Years of experience" },
    ];
  
    return (
      <div className="py-12 md:py-24 flex flex-col gap-12 md:gap-24">
        <div className="text-center flex flex-col gap-4">
          <h2 className="text-3xl sm:text-5xl font-bold">Our Success</h2>
          <p className="text-gray-500 mt-2 max-w-xl md:max-w-2xl mx-auto">
            Ornare id fames interdum porttitor nulla turpis etiam. Diam vitae
            sollicitudin at nec nam et pharetra gravida. Adipiscing a quis
            ultrices eu ornare tristique vel nisl orci.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-5xl md:text-7xl font-extralight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500">
                {stat.value}
              </p>
              <p className="text-xl md:text-2xl text-[#010514CC]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
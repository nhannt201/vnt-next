'use client';

function AirportsSection() {
  return (
    <section className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto py-[50px]">
      <div
        className="flex items-center min-h-[75px] py-4 sm:py-[15px] border border-[#FFAB38] rounded-lg"
        style={{
          background: 'linear-gradient(90deg, #FEFCF6 0%, #FBF1CD 100%)',
        }}
      >
        {/* Text content */}
        <div className="flex flex-wrap items-center px-[50px]">
          <p className="text-black font-medium text-[18px] mr-[70px]">
            Các sân bay chính của T&apos;Way Air:
          </p>
          <p className="text-[#1E922D] font-medium text-[18px] mr-[70px]">
            Sân bay quốc tế Gimpo
          </p>
          <p className="text-[#1E922D] font-medium text-[18px]">
            Sân bay quốc tế Incheon
          </p>
        </div>
      </div>
    </section>
  );
}

export default AirportsSection;

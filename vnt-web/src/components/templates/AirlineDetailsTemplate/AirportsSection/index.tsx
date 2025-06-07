'use client';

function AirportsSection() {
  return (
    <section className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto py-8 sm:py-10 md:py-[50px]">
      <div
        className="flex flex-col sm:flex-row sm:items-center min-h-[75px] py-4 sm:py-[15px] border border-[#FFAB38] rounded-lg"
        style={{
          background: 'linear-gradient(90deg, #FEFCF6 0%, #FBF1CD 100%)',
        }}
      >
        {/* Text content */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center px-4 sm:px-8 md:px-[50px] gap-2 sm:gap-4 md:gap-[70px]">
          <p className="text-black font-medium text-[16px] sm:text-[17px] md:text-[18px] mb-2 sm:mb-0">
            Các sân bay chính của T&apos;Way Air:
          </p>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 md:gap-[70px]">
            <p className="text-[#1E922D] font-medium text-[16px] sm:text-[17px] md:text-[18px]">
              Sân bay quốc tế Gimpo
            </p>
            <p className="text-[#1E922D] font-medium text-[16px] sm:text-[17px] md:text-[18px]">
              Sân bay quốc tế Incheon
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AirportsSection;

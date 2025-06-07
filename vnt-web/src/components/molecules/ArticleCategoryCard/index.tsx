interface ArticleCategoryCardProps {
  categories: string[];
}

function ArticleCategoryCard({ categories }: ArticleCategoryCardProps) {
  return (
    <div
      className="bg-[#F5F5F5] p-4 sm:p-5"
      style={{ backgroundColor: '#F5F5F5' }}
    >
      <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-black mb-3 sm:mb-4">
        DANH MỤC BÀI VIẾT
      </h3>
      <div className="space-y-2">
        {categories.map((category, index) => (
          <p
            key={index}
            className="text-[#007DBE] text-xs sm:text-sm md:text-base"
            style={{
              fontWeight: 500,
              color: '#007DBE',
            }}
          >
            {index + 1}. {category}
          </p>
        ))}
      </div>
    </div>
  );
}

export default ArticleCategoryCard;

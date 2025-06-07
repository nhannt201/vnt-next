interface ArticleCategoryCardProps {
  categories: string[];
}

function ArticleCategoryCard({ categories }: ArticleCategoryCardProps) {
  return (
    <div className="bg-[#F5F5F5] p-5" style={{ backgroundColor: '#F5F5F5' }}>
      <h3
        className="text-black mb-4"
        style={{
          fontWeight: 600,
          fontSize: '23px',
        }}
      >
        DANH MỤC BÀI VIẾT
      </h3>
      <div className="space-y-2">
        {categories.map((category, index) => (
          <p
            key={index}
            className="text-[#007DBE]"
            style={{
              fontWeight: 500,
              fontSize: '16px',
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

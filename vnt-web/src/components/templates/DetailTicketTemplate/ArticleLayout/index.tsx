import ArticleContent from '@/components/organisms/ArticleContent';
import ArticleSidebar from '@/components/organisms/ArticleSidebar';
import MobileArticleThumbnail from '@/components/molecules/MobileArticleThumbnail';
import dynamic from 'next/dynamic';

// Dynamic import for client-side components
const MobileArticleHeader = dynamic(
  () => import('@/components/organisms/MobileArticleHeader'),
  {
    loading: () => null,
  }
);

interface ArticleLayoutProps {
  title: string;
  thumbnailSrc?: string;
  thumbnailAlt?: string;
}

function ArticleLayout({
  title,
  thumbnailSrc = '/images/thumbnails/seoul-thumb.png',
  thumbnailAlt = 'Article thumbnail',
}: ArticleLayoutProps) {
  return (
    <>
      {/* Desktop Layout - Large screens only */}
      <div className="hidden lg:block">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8 py-8">
          <div className="flex gap-[25px]">
            <div className="flex-1 min-w-0">
              <ArticleContent title={title} />
            </div>
            <div className="flex-shrink-0 w-full max-w-[395px]">
              <ArticleSidebar />
            </div>
          </div>
        </div>
      </div>
      {/* Tablet Layout - Single column */}
      <div className="hidden md:block lg:hidden">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8 py-8">
          <div className="flex flex-col gap-8">
            <div className="w-full">
              <ArticleContent title={title} />
            </div>
            <div className="w-full">
              <ArticleSidebar />
            </div>
          </div>
        </div>
      </div>{' '}
      {/* Mobile Layout */}
      <div className="block md:hidden">
        {/* Mobile Header - Client component */}
        <MobileArticleHeader title="Chi tiết bài viết" />

        {/* Mobile Thumbnail - Server component */}
        <MobileArticleThumbnail
          src={thumbnailSrc}
          alt={thumbnailAlt}
          width={390}
          height={220}
          priority
        />

        {/* Mobile Article Content - Server component */}
        <ArticleContent title={title} />
      </div>
    </>
  );
}

export default ArticleLayout;

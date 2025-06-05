import { notFound } from 'next/navigation';
import ListTicketsTemplate from '@/components/templates/ListTicketsTemplate';

interface SlugPageProps {
  params: Promise<{
    slug: string[];
  }>;
}

export default async function SlugPage({ params }: SlugPageProps) {
  const { slug } = await params;
  const path = `/${slug.join('/')}`;
  
  // Mock: Kiểm tra nếu path là "/ve-may-bay-di-ha-noi" thì trả về ListTicketsTemplate
  if (path === '/ve-may-bay-di-ha-noi') {
    return <ListTicketsTemplate path={path} />;
  }
  
  // Có thể thêm các path khác tại đây
  // if (path === '/ve-may-bay-di-da-nang') {
  //   return <ListTicketsTemplate path={path} />;
  // }
  
  // Nếu không match với bất kỳ path nào thì trả về 404
  notFound();
}

export async function generateMetadata({ params }: SlugPageProps) {
  const { slug } = await params;
  const path = `/${slug.join('/')}`;
  
  return {
    title: `Vietnam Tickets - ${path}`,
    description: `Trang cho đường dẫn ${path}`,
  };
}

'use client';

import { useEffect, useRef } from 'react';
import '@/components/organisms/CKEditor/ckeditor-custom.css';
import '@/components/organisms/CKEditor/ckeditor-public.css';
import 'ckeditor5/ckeditor5-content.css';

interface CKEditorContentRendererProps {
  content: string;
  className?: string;
  variant?: 'admin' | 'public';
  isPublic?: boolean;
}

const CKEditorContentRenderer: React.FC<CKEditorContentRendererProps> = ({
  content,
  className = '',
  variant = 'admin',
  isPublic = false,
}) => {
  const contentRef = useRef<HTMLDivElement>(null);

  const actualVariant = isPublic ? 'public' : variant;

  useEffect(() => {
    if (contentRef.current) {
      void contentRef.current.offsetHeight;
    }
  }, [content]);

  const baseClasses = 'ck-content';
  const variantClasses = actualVariant === 'public' ? 'ck-content-public' : '';
  const combinedClasses =
    `${baseClasses} ${variantClasses} ${className}`.trim();

  return (
    <div
      ref={contentRef}
      className={combinedClasses}
      dangerouslySetInnerHTML={{ __html: content }}
      style={{
        fontFamily: 'inherit',
        fontSize: 'inherit',
        lineHeight: 'inherit',
      }}
    />
  );
};

export default CKEditorContentRenderer;

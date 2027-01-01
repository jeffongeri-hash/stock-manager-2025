import React from 'react';
import { useLocation } from 'react-router-dom';
import { AdSlot } from '@/components/AdSlot';
import { PageLayout } from '@/components/layout/PageLayout';

interface Props {
  src: string;
  title: string;
}

const BlogPage: React.FC<Props> = ({ src, title }) => {
  const location = useLocation();
  const iframeSrc = `${src}${location.search || ''}`;
  return (
    <PageLayout>
      <iframe
        src={iframeSrc}
        title={title}
        className="w-full border-0"
        style={{ height: '100vh' }}
        allow="clipboard-read; clipboard-write"
      />
      <div className="max-w-3xl mx-auto px-4"><AdSlot slot="blog-end" /></div>
    </PageLayout>
  );
};

export default BlogPage;

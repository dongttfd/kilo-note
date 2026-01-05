import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Card, CardContent } from '@/components/ui/card';

interface MarkdownPreviewProps {
  content: string;
}

const MarkdownPreview: React.FC<MarkdownPreviewProps> = ({ content }) => {
 return (
    <Card className="h-full">
      <CardContent className="p-4 overflow-y-auto h-full">
        <div className="prose max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {content || 'Chưa có nội dung để hiển thị'}
          </ReactMarkdown>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarkdownPreview;
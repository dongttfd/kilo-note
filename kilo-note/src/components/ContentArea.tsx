import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  Copy,
  Eye,
  EyeOff,
  Plus
} from 'lucide-react';

interface Note {
  id: number;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  folderId?: number;
}

interface ContentAreaProps {
  note: Note | null;
  onEdit: (note: Partial<Note>) => void;
  onNewNote?: () => void;
  totalNotesCount?: number;
}

const ContentArea: React.FC<ContentAreaProps> = ({
  note,
  onEdit,
  onNewNote,
  totalNotesCount
}) => {
  const [isPreviewMode, setIsPreviewMode] = useState(true);
  const [editedContent, setEditedContent] = useState('');

  // Cập nhật editedContent khi note thay đổi, nhưng giữ nguyên chế độ xem
 React.useEffect(() => {
    if (note) {
      setEditedContent(note.content);
    } else {
      setEditedContent('');
    }
  }, [note?.id]); // Chỉ cập nhật khi id của note thay đổi



  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header - Always show */}
      <div className="border-b border-border p-5 flex items-center justify-between bg-card">
        <div className="flex items-center gap-3">
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-9 w-[200px] p-0 flex items-center justify-center">
            <Copy className="h-5 w-5" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={async () => {
              // Chuyển sang chế độ chỉnh sửa trước
              setIsPreviewMode(false);
              
              // Gọi hàm tạo ghi chú mới
              await onNewNote?.();
            }}
            className="flex items-center gap-2 w-[200px] justify-center"
          >
            <Plus className="h-4 w-4" />
            <span className="truncate">Thêm mới</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (note) {
                if (isPreviewMode) {
                  // Switching to edit mode
                  setEditedContent(note.content);
                } else {
                  // Switching to preview mode - save changes
                  if (note && editedContent !== note.content) {
                    onEdit({ content: editedContent });
                  }
                }
                setIsPreviewMode(!isPreviewMode);
              }
            }}
            className="flex items-center gap-2 w-[200px] justify-center"
            disabled={!note} // Disable if no note is selected
          >
            {isPreviewMode ? (
              <>
                <Eye className="h-4 w-4" />
                <span className="truncate">Chỉnh sửa</span>
              </>
            ) : (
              <>
                <EyeOff className="h-4 w-4" />
                <span className="truncate">Xem trước</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 bg-background w-full">
        {note ? (
          <>
            {isPreviewMode ? (
              <div className="prose prose-lg max-w-full w-full text-foreground text-base">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{note.content}</ReactMarkdown>
              </div>
            ) : (
              <Textarea
                value={editedContent}
                onChange={(e) => {
                  // Cập nhật nội dung đã chỉnh sửa
                  setEditedContent(e.target.value);
                  
                  // Luôn gọi onEdit khi người dùng gõ để lưu thay đổi
                  if (note) {
                    onEdit({ content: e.target.value });
                  }
                }}
                className="w-full h-full min-h-[500px] resize-none border-none focus-visible:ring-0 focus-visible:ring-offset-0 text-foreground text-base leading-relaxed max-w-full"
                placeholder="Bắt đầu viết ghi chú của bạn..."
              />
            )}
          </>
        ) : (
          // Show placeholder when no note is selected
          <div className="flex items-center justify-center h-full">
            <div className="text-center p-8 max-w-md">
              <h2 className="text-2xl font-semibold mb-3">
                {totalNotesCount && totalNotesCount > 0 ? 'Chọn một ghi chú' : 'Hãy tạo một ghi chú'}
              </h2>
              {totalNotesCount && totalNotesCount > 0 ? (
                <p className="text-muted-foreground text-base">
                  Chọn một ghi chú từ danh sách bên trái để xem và chỉnh sửa nội dung
                </p>
              ) : null}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      {note && (
        <div className="border-t border-border p-4 text-sm text-muted-foreground flex justify-between bg-card">
          <div>
            Tạo lúc: {new Date(note.createdAt).toLocaleString('vi-VN')}
          </div>
          <div>
            Cập nhật lúc: {new Date(note.updatedAt).toLocaleString('vi-VN')}
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentArea;
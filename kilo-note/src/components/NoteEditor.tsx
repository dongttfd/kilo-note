import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Quote,
  Code,
  Hash,
  Image,
  Link,
  Save,
  Eye,
  Edit3
} from 'lucide-react';

interface Note {
  id?: number;
  title: string;
 content: string;
 createdAt?: Date;
 updatedAt?: Date;
 isImportant?: boolean;
  folderId?: number;
}

interface NoteEditorProps {
  note: Partial<Note> | null;
  onSave: (note: Partial<Note>) => void;
  onCancel: () => void;
}

const NoteEditor: React.FC<NoteEditorProps> = ({ note, onSave, onCancel }) => {
  const [editedNote, setEditedNote] = useState<Partial<Note>>(note || { title: '', content: '' });
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');

 const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditedNote({ ...editedNote, title: e.target.value });
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setEditedNote({ ...editedNote, content: e.target.value });
  };

  const handleSave = () => {
    onSave(editedNote);
  };

  const insertMarkdownSyntax = (syntax: string) => {
    const textarea = document.getElementById('note-content') as HTMLTextAreaElement;
    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const text = textarea.value;
      const newText = text.substring(0, start) + syntax + text.substring(end);
      setEditedNote({ ...editedNote, content: newText });
      
      // Update cursor position
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + syntax.length/2, start + syntax.length/2);
      }, 0);
    }
  };

  return (
    <Card className="h-full flex flex-col border-0 shadow-none">
      <CardContent className="p-0 flex flex-col h-full">
        <div className="p-4 border-b border-border bg-background">
          <input
            type="text"
            value={editedNote.title || ''}
            onChange={handleTitleChange}
            placeholder="Tiêu đề ghi chú..."
            className="w-full text-xl font-semibold bg-transparent border-none focus-visible:ring-0 focus:outline-none"
          />
        </div>

        <Tabs value={activeTab} onValueChange={(v: string) => setActiveTab(v as 'edit' | 'preview')} className="flex-1 flex flex-col">
          <div className="px-4 py-3 border-b border-border flex justify-between items-center bg-background">
            <TabsList className="h-8">
              <TabsTrigger value="edit" className="h-7 text-sm flex items-center gap-2">
                <Edit3 className="h-4 w-4" />
                Chỉnh sửa
              </TabsTrigger>
              <TabsTrigger value="preview" className="h-7 text-sm flex items-center gap-2">
                <Eye className="h-4 w-4" />
                Xem trước
              </TabsTrigger>
            </TabsList>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={onCancel}>
                Hủy
              </Button>
              <Button size="sm" onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                Lưu
              </Button>
            </div>
          </div>

          <TabsContent value="edit" className="flex-1 m-0 p-4 flex flex-col">
            <div className="toolbar mb-3 flex flex-wrap gap-1">
              <Button
                variant="outline"
                size="sm"
                className="h-8 w-8 p-1"
                onClick={() => insertMarkdownSyntax('**bold text**')}
                title="In đậm"
              >
                <Bold className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-8 w-8 p-1"
                onClick={() => insertMarkdownSyntax('*italic text*')}
                title="In nghiêng"
              >
                <Italic className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-8 w-8 p-1"
                onClick={() => insertMarkdownSyntax('\n- list item')}
                title="Danh sách"
              >
                <List className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-8 w-8 p-1"
                onClick={() => insertMarkdownSyntax('\n1. ordered list item')}
                title="Danh sách đánh số"
              >
                <ListOrdered className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-8 w-8 p-1"
                onClick={() => insertMarkdownSyntax('\n> blockquote')}
                title="Trích dẫn"
              >
                <Quote className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-8 w-8 p-1"
                onClick={() => insertMarkdownSyntax('`code`')}
                title="Mã"
              >
                <Code className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-8 w-8 p-1"
                onClick={() => insertMarkdownSyntax('\n# Heading')}
                title="Tiêu đề"
              >
                <Hash className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-8 w-8 p-1"
                onClick={() => insertMarkdownSyntax('![alt text](url)')}
                title="Hình ảnh"
              >
                <Image className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-8 w-8 p-1"
                onClick={() => insertMarkdownSyntax('[link](url)')}
                title="Liên kết"
              >
                <Link className="h-4 w-4" />
              </Button>
            </div>
            <Textarea
              id="note-content"
              value={editedNote.content || ''}
              onChange={handleContentChange}
              className="flex-1 resize-none border-none focus-visible:ring-0 focus-visible:ring-offset-0 text-base"
              placeholder="Nội dung ghi chú (hỗ trợ Markdown)..."
            />
          </TabsContent>

          <TabsContent value="preview" className="flex-1 m-0 p-4 overflow-y-auto">
            <div className="prose max-w-none text-base">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {editedNote.content || 'Chưa có nội dung để xem trước'}
              </ReactMarkdown>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default NoteEditor;
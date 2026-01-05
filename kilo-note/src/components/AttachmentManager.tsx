import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Paperclip,
  Download,
 Trash2,
 FileIcon,
  Image as ImageIcon,
  FileTextIcon,
  Music,
  Video
} from 'lucide-react';

interface Attachment {
  id: number;
  noteId: number;
  fileName: string;
  mimeType: string;
  size: number; // in bytes
  createdAt: Date;
}

interface AttachmentManagerProps {
  attachments: Attachment[];
  onAttachmentAdd: (file: File) => void;
  onAttachmentRemove: (id: number) => void;
}

const AttachmentManager: React.FC<AttachmentManagerProps> = ({
  attachments,
  onAttachmentAdd,
  onAttachmentRemove
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const files = Array.from(e.dataTransfer.files);
      files.forEach(file => {
        handleFileUpload(file);
      });
    }
 };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const files = Array.from(e.target.files);
      files.forEach(file => {
        handleFileUpload(file);
      });
    }
  };

  const handleFileUpload = async (file: File) => {
    // In a real implementation, we would upload the file to storage
    // For now, we'll just add it to the attachments list
    setUploadProgress(0);
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev === null) return 0;
        const newProgress = prev + 10;
        if (newProgress >= 100) {
          clearInterval(interval);
          setTimeout(() => setUploadProgress(null), 500);
          return 100;
        }
        return newProgress;
      });
    }, 20);
    
    // Add the file to attachments after "upload"
    setTimeout(() => {
      onAttachmentAdd(file);
    }, 2000);
  };

  const getFileIcon = (mimeType: string) => {
    if (mimeType.startsWith('image/')) {
      return <ImageIcon className="h-5 w-5" />;
    } else if (mimeType.startsWith('audio/')) {
      return <Music className="h-5 w-5" />;
    } else if (mimeType.startsWith('video/')) {
      return <Video className="h-5 w-5" />;
    } else if (mimeType.includes('pdf')) {
      return <FileTextIcon className="h-5 w-5" />;
    } else {
      return <FileIcon className="h-5 w-5" />;
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' bytes';
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    else return (bytes / 1048576).toFixed(1) + ' MB';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">Tệp đính kèm</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Upload Area */}
        <div 
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
            isDragging ? 'border-primary bg-primary/10' : 'border-border'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => document.getElementById('file-upload')?.click()}
        >
          <input
            id="file-upload"
            type="file"
            className="hidden"
            onChange={handleFileInput}
            multiple
          />
          <Paperclip className="h-8 w-8 mx-auto text-muted-foreground" />
          <p className="mt-2 text-sm text-muted-foreground">
            Kéo và thả tệp vào đây hoặc click để chọn
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Hỗ trợ tất cả các loại tệp
          </p>
        </div>

        {/* Upload Progress */}
        {uploadProgress !== null && (
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-1">
              <span>Đang tải lên...</span>
              <span>{uploadProgress}%</span>
            </div>
            <Progress value={uploadProgress} className="w-full" />
          </div>
        )}

        {/* Attachments List */}
        {attachments.length > 0 && (
          <div className="mt-4 space-y-2">
            {attachments.map(attachment => (
              <div 
                key={attachment.id} 
                className="flex items-center justify-between p-2 border rounded-md hover:bg-muted"
              >
               <div className="flex items-center space-x-2 overflow-hidden">
                 {getFileIcon(attachment.mimeType)}
                 <div className="min-w-0">
                   <p className="text-sm font-medium truncate">{attachment.fileName}</p>
                   <p className="text-xs text-muted-foreground">
                     {formatFileSize(attachment.size)}
                   </p>
                 </div>
               </div>
               <div className="flex items-center space-x-1">
                 <Button variant="ghost" size="sm" onClick={() => onAttachmentRemove(attachment.id)}>
                   <Trash2 className="h-4 w-4" />
                 </Button>
                 <Button variant="ghost" size="sm">
                   <Download className="h-4 w-4" />
                 </Button>
               </div>
             </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AttachmentManager;
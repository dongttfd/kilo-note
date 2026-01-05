import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import {
 Folder,
  Plus,
  MoreHorizontal,
  Edit3,
  Trash2
} from 'lucide-react';

interface Folder {
  id: number;
  name: string;
 createdAt: Date;
 updatedAt: Date;
}

interface FolderManagerProps {
  folders: Folder[];
  onFolderCreate: (name: string) => void;
  onFolderUpdate: (id: number, name: string) => void;
  onFolderDelete: (id: number) => void;
  onFolderSelect: (id: number) => void;
  selectedFolderId?: number;
}

const FolderManager: React.FC<FolderManagerProps> = ({
  folders,
  onFolderCreate,
  onFolderUpdate,
  onFolderDelete,
  onFolderSelect,
  selectedFolderId
}) => {
  const [newFolderName, setNewFolderName] = useState('');
  const [editingFolderId, setEditingFolderId] = useState<number | null>(null);
  const [editingFolderName, setEditingFolderName] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleCreateFolder = () => {
    if (newFolderName.trim()) {
      onFolderCreate(newFolderName.trim());
      setNewFolderName('');
      setIsDialogOpen(false);
    }
  };

  const startEditing = (folder: Folder) => {
    setEditingFolderId(folder.id);
    setEditingFolderName(folder.name);
  };

  const saveEdit = () => {
    if (editingFolderId && editingFolderName.trim()) {
      onFolderUpdate(editingFolderId, editingFolderName.trim());
      setEditingFolderId(null);
      setEditingFolderName('');
    }
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium">Thư mục</h3>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm">
              <Plus className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Tạo thư mục mới</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input
                placeholder="Tên thư mục..."
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleCreateFolder()}
              />
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Hủy</Button>
                <Button onClick={handleCreateFolder}>Tạo</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-1">
        {folders.map(folder => (
          <div
            key={folder.id}
            className={`flex items-center justify-between rounded-md p-2 ${
              selectedFolderId === folder.id ? 'bg-accent' : 'hover:bg-muted'
            }`}
          >
            <Button
              variant="ghost"
              className="w-full justify-start"
              onClick={() => onFolderSelect(folder.id)}
            >
              <Folder className="h-4 w-4 mr-2" />
              {editingFolderId === folder.id ? (
                <Input
                  value={editingFolderName}
                  onChange={(e) => setEditingFolderName(e.target.value)}
                  onBlur={saveEdit}
                  onKeyPress={(e) => e.key === 'Enter' && saveEdit()}
                  className="h-6 px-2 ml-1"
                  autoFocus
                />
              ) : (
                <span>{folder.name}</span>
              )}
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => startEditing(folder)}>
                  <Edit3 className="h-4 w-4 mr-2" />
                  Sửa
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-red-600 focus:text-red-700"
                  onClick={() => onFolderDelete(folder.id)}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Xóa
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FolderManager;
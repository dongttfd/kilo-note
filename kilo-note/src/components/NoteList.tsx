import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Trash2
} from 'lucide-react';

interface Note {
  id: number;
  title: string;
 content: string;
 createdAt: Date;
 updatedAt: Date;
 folderId?: number;
}

interface NoteListProps {
  notes: Note[];
  selectedNoteId?: number;
  onNoteSelect: (noteId: number) => void;
  onNoteContextMenu: (noteId: number, event: React.MouseEvent) => void;
  onDeleteNote: (noteId: number) => void;
  onUpdateNoteTitle: (noteId: number, newTitle: string) => void;
}

// Hàm để nhóm ghi chú theo ngày
const groupNotesByDate = (notes: Note[]) => {
  const groups: { [key: string]: Note[] } = {};
  
  notes.forEach(note => {
    const date = new Date(note.updatedAt);
    const dateKey = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
    if (!groups[dateKey]) {
      groups[dateKey] = [];
    }
    groups[dateKey].push(note);
  });

  // Sắp xếp các nhóm theo ngày giảm dần
  const sortedKeys = Object.keys(groups).sort((a, b) => {
    return new Date(b).getTime() - new Date(a).getTime();
  });

  return sortedKeys.map(key => ({
    date: key,
    dateLabel: formatDateLabel(new Date(groups[key][0].updatedAt)),
    notes: groups[key].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
  }));
};

// Hàm để định dạng nhãn ngày
const formatDateLabel = (date: Date) => {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const yesterdayOnly = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate());
  
  if (dateOnly.getTime() === todayOnly.getTime()) {
    return 'Hôm nay';
  } else if (dateOnly.getTime() === yesterdayOnly.getTime()) {
    return 'Hôm qua';
  } else {
    return date.toLocaleDateString('vi-VN', { day: 'numeric', month: 'long', year: 'numeric' });
  }
};

const NoteList: React.FC<NoteListProps> = ({
  notes,
  selectedNoteId,
  onNoteSelect,
  onNoteContextMenu,
  onDeleteNote,
  onUpdateNoteTitle
}) => {
  const [editingNoteId, setEditingNoteId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');

  const groupedNotes = groupNotesByDate(notes);

  const handleDoubleClick = (note: Note) => {
    setEditingNoteId(note.id);
    setEditValue(note.title);
  };

  const handleBlur = () => {
    if (editingNoteId !== null && editValue.trim() !== '') {
      onUpdateNoteTitle(editingNoteId, editValue);
    }
    setEditingNoteId(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleBlur();
    } else if (e.key === 'Escape') {
      setEditingNoteId(null);
    }
  };

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {groupedNotes.map(group => (
        <div key={group.date} className="mb-4">
          <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 px-1">
            {group.dateLabel}
          </h3>
          <div className="space-y-1">
            {group.notes.map(note => (
              <div
                key={note.id.toString()}
                className="relative group flex items-center"
              >
                <Button
                  variant={selectedNoteId === note.id ? "secondary" : "ghost"}
                  className="w-full justify-start h-10 px-2 truncate"
                  onClick={() => {
                    // Gọi hàm chọn note
                    onNoteSelect(note.id);
                  }}
                  onContextMenu={(e) => onNoteContextMenu(note.id, e)}
                  onDoubleClick={() => handleDoubleClick(note)}
                >
                  <div className="flex flex-col flex-1 min-w-0 text-left truncate">
                    <div className="font-semibold truncate text-sm">
                      {editingNoteId === note.id ? (
                        <input
                          type="text"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          onBlur={handleBlur}
                          onKeyDown={handleKeyDown}
                          autoFocus
                          className="w-full bg-transparent border-b border-gray-40 focus:border-blue-50 outline-none font-semibold truncate"
                        />
                      ) : (
                        note.content.split('\n')[0]?.substring(0, 50) + (note.content.split('\n')[0]?.length > 50 ? '...' : '') || 'Ghi chú không có tiêu đề'
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground truncate">
                      {new Date(note.updatedAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity ml-2 flex-shrink-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteNote(note.id);
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default NoteList;
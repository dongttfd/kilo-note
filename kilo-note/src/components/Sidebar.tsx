import React from 'react';
import { Input } from '@/components/ui/input';
import NoteList from '@/components/NoteList';
import {
  Search
} from 'lucide-react';

interface Note {
  id: number;
  title: string;
 content: string;
 createdAt: Date;
 updatedAt: Date;
 isImportant: boolean;
 folderId?: number;
}

interface SidebarProps {
  notes: Note[];
 onNoteSelect: (noteId: number) => void;
 onDeleteNote: (noteId: number) => void;
  onUpdateNoteTitle: (noteId: number, newTitle: string) => void;
  selectedNoteId?: number;
}

const Sidebar: React.FC<SidebarProps> = ({
  notes,
  onNoteSelect,
  onDeleteNote,
  onUpdateNoteTitle,
  selectedNoteId
}) => {
  const [searchTerm, setSearchTerm] = React.useState('');

  // Filter notes based on search term (case-insensitive)
  const filteredNotes = React.useMemo(() => {
    if (!searchTerm.trim()) {
      return notes;
    }
    const lowerSearchTerm = searchTerm.toLowerCase();
    return notes.filter(note =>
      note.title.toLowerCase().includes(lowerSearchTerm) ||
      note.content.toLowerCase().includes(lowerSearchTerm)
    );
  }, [notes, searchTerm]);
  return (
    <div className="flex flex-col h-full w-[350px]">
      {/* Toolbar with search */}
      <div className="p-3 border-b border-border flex items-center gap-2">
        <div className="relative flex-1">
          <Input
            placeholder="Tìm kiếm ghi chú..."
            className="search-input-large w-full border-0"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-6 w-6 text-muted-foreground" />
        </div>
      </div>


      {/* Notes Section */}
      <div className="flex-1 overflow-y-auto p-2 min-w-full">
        <div className="flex flex-col h-full overflow-y-auto">
          <NoteList
            notes={filteredNotes}
            selectedNoteId={selectedNoteId}
            onNoteSelect={onNoteSelect}
            onNoteContextMenu={() => {}}
            onDeleteNote={onDeleteNote}
            onUpdateNoteTitle={onUpdateNoteTitle}
          />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import AppLayout from './components/AppLayout';
import Sidebar from './components/Sidebar';
import ContentArea from './components/ContentArea';
import type { Note } from './lib/db/schema';
import dbManager from './lib/db/indexed-db';
import { addSampleData } from './lib/sample-data';

const App: React.FC = () => {
  const [notes, setNotes] = useState<(Note & { id: number })[]>([]);
  const [selectedNoteId, setSelectedNoteId] = useState<number | null>(null);
  const [selectedNote, setSelectedNote] = useState<(Note & { id: number }) | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize the database and load data
 useEffect(() => {
   const initializeApp = async () => {
     try {
       await dbManager.init();
       
       // Check if we have notes in the database
       const existingNotes = await dbManager.getAllNotes();
       if (existingNotes.length === 0) {
         // Add sample data including notes from last week and last month
         await addSampleData();
       }
       
       // Tải lại danh sách notes sau khi đảm bảo sample data đã được thêm
       await loadNotes();
     } catch (error) {
       console.error('Error initializing app:', error);
     } finally {
       setIsLoading(false);
     }
   };

   initializeApp();
 }, []);

  // Helper function to ensure id is present
  const ensureId = <T extends { id?: number }>(item: T): T & { id: number } => {
    if (item.id === undefined) {
      throw new Error('Item must have an id');
    }
    return item as T & { id: number };
  };

  // Load notes from database
  const loadNotes = async () => {
    try {
      const loadedNotes = await dbManager.getAllNotes();
      
      // Lọc các note trùng lặp theo id
      const uniqueNotes = loadedNotes
        .filter((note, index, self) =>
          note.id !== undefined &&
          self.findIndex(n => n.id === note.id) === index
        )
        .map(ensureId)
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
      
      setNotes(uniqueNotes);
      
      // If we have notes and no note is selected, select the first one
      if (uniqueNotes.length > 0 && !selectedNoteId) {
        setSelectedNoteId(uniqueNotes[0].id || null);
      }
    } catch (error) {
      console.error('Error loading notes:', error);
    }
 };

  // Load selected note when selectedNoteId changes
 useEffect(() => {
    if (selectedNoteId) {
      const note = notes.find(n => n.id === selectedNoteId) || null;
      setSelectedNote(note);
    } else {
      setSelectedNote(null);
    }
  }, [selectedNoteId, notes]);


  // Handler for creating a new note
  const handleNewNote = useCallback(async () => {
    try {
      const newNote: Omit<Note, 'id' | 'createdAt' | 'updatedAt'> = {
        title: 'Ghi chú mới',
        content: ''
      };

      const noteId = await dbManager.addNote(newNote);
      const fullNote = {
        ...newNote,
        id: noteId,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      setNotes(prev => {
        const notesMap = new Map();
        for (const note of prev) {
          notesMap.set(note.id, note);
        }
        
        // Thêm note mới, ghi đè nếu đã tồn tại
        notesMap.set(noteId, ensureId(fullNote));
        
        return Array.from(notesMap.values()).sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
      });
      setSelectedNoteId(noteId);
    } catch (error) {
      console.error('Error creating note:', error);
    }
  }, []);

  // Handler for selecting a note
 const handleNoteSelect = useCallback((noteId: number) => {
    // Cập nhật note được chọn
    setSelectedNoteId(noteId);
  }, []);


   // Handler for deleting a note
   const handleDeleteNote = useCallback(async (noteId: number) => {
     try {
       await dbManager.deleteNote(noteId);
       setNotes(prev => {
         const notesMap = new Map();
         for (const note of prev) {
           notesMap.set(note.id, note);
         }
         
         // Xóa note theo ID
         notesMap.delete(noteId);
         
         return Array.from(notesMap.values()).sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
       });
       
       // If the deleted note was the selected one, clear selection
       if (selectedNoteId === noteId) {
         setSelectedNoteId(null);
       }
     } catch (error) {
       console.error('Error deleting note:', error);
     }
   }, [selectedNoteId]);

   // Handler for updating note title
   const handleUpdateNoteTitle = useCallback(async (noteId: number, newTitle: string) => {
     try {
       await dbManager.updateNote(noteId, { title: newTitle });
       
       setNotes(prev => {
         const notesMap = new Map();
         for (const note of prev) {
           notesMap.set(note.id, note);
         }
         
         // Cập nhật note theo ID
         if (notesMap.has(noteId)) {
           const existingNote = notesMap.get(noteId);
           notesMap.set(noteId, { ...existingNote, title: newTitle });
         }
         
         return Array.from(notesMap.values()).sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
       });
       
       if (selectedNote && selectedNote.id === noteId) {
         setSelectedNote({ ...selectedNote, title: newTitle });
       }
     } catch (error) {
       console.error('Error updating note title:', error);
     }
   }, [selectedNote]);

   // Handler for editing note data
   const handleEditNote = useCallback(async (data: Partial<Note>) => {
     if (selectedNote) {
       const updatedNote = { ...selectedNote, ...data, updatedAt: new Date() };
       setSelectedNote(updatedNote);
       
       // Cập nhật vào cơ sở dữ liệu
       try {
         await dbManager.updateNote(selectedNote.id, data);
         
         // Cập nhật danh sách notes
         setNotes(prev => {
           const notesMap = new Map();
           for (const note of prev) {
             notesMap.set(note.id, note);
           }
           
           // Cập nhật note theo ID
           if (notesMap.has(selectedNote.id)) {
             const existingNote = notesMap.get(selectedNote.id);
             notesMap.set(selectedNote.id, { ...existingNote, ...data, updatedAt: new Date() });
           }
           
           return Array.from(notesMap.values()).sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
         });
       } catch (error) {
         console.error('Error updating note in database:', error);
       }
     }
   }, [selectedNote]);

    // Memoized sidebar and content area to prevent unnecessary re-renders
    const memoizedSidebar = useMemo(() => {
      // Đảm bảo danh sách notes không có phần tử trùng lặp trước khi truyền cho Sidebar
      const uniqueNotes = notes.filter((note, index, self) =>
        self.findIndex(n => n.id === note.id) === index
      );
      
      return (
        <Sidebar
          notes={uniqueNotes.map(note => ({...note, isImportant: false}))}
          onNoteSelect={handleNoteSelect}
          onDeleteNote={handleDeleteNote}
          onUpdateNoteTitle={handleUpdateNoteTitle}
          selectedNoteId={selectedNoteId || undefined}
        />
      );
    }, [notes, handleNoteSelect, handleDeleteNote, handleUpdateNoteTitle, selectedNoteId]);
   
    const memoizedContentArea = useMemo(() => (
      <ContentArea
        note={selectedNote}
        onEdit={handleEditNote}
        onNewNote={handleNewNote}
        totalNotesCount={notes.length}
      />
    ), [selectedNote, handleEditNote, handleNewNote, notes.length]);

    if (isLoading) {
       return (
         <div className="flex items-center justify-center h-screen">
           <div className="text-lg">Đang tải ứng dụng...</div>
         </div>
       );
     }

    return (
      <AppLayout
        sidebar={memoizedSidebar}
        content={memoizedContentArea}
      />
    );
  };

export default App;

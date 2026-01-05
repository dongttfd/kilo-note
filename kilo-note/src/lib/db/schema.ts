// Schema định nghĩa cấu trúc cho IndexedDB
export interface Note {
  id?: number;
  title: string;
 content: string;
 createdAt: Date;
 updatedAt: Date;
 folderId?: number;
}

export interface Folder {
  id?: number;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Attachment {
  id?: number;
  noteId: number;
  fileName: string;
  fileData: ArrayBuffer | string;
  mimeType: string;
  size: number;
  createdAt: Date;
}

// Cấu hình phiên bản database và các object store
export const DB_CONFIG = {
  dbName: 'NotesDB',
  version: 2,
  stores: {
    notes: {
      name: 'notes',
      keyPath: 'id',
      autoIncrement: true,
      indexes: [
        { name: 'title', keyPath: 'title' },
        { name: 'createdAt', keyPath: 'createdAt' },
        { name: 'updatedAt', keyPath: 'updatedAt' },
        { name: 'folderId', keyPath: 'folderId' }
      ]
    },
    folders: {
      name: 'folders',
      keyPath: 'id',
      autoIncrement: true,
      indexes: [
        { name: 'name', keyPath: 'name' },
        { name: 'createdAt', keyPath: 'createdAt' },
        { name: 'updatedAt', keyPath: 'updatedAt' }
      ]
    },
    attachments: {
      name: 'attachments',
      keyPath: 'id',
      autoIncrement: true,
      indexes: [
        { name: 'noteId', keyPath: 'noteId' },
        { name: 'fileName', keyPath: 'fileName' },
        { name: 'createdAt', keyPath: 'createdAt' }
      ]
    }
  }
};
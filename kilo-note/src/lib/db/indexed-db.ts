import { DB_CONFIG } from './schema';
import type { Note, Folder, Attachment } from './schema';

class IndexedDBManager {
  private db: IDBDatabase | null = null;
  private dbName: string = DB_CONFIG.dbName;
  private version: number = DB_CONFIG.version;

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);

      request.onerror = () => {
        reject(`Lỗi khi mở database: ${request.error}`);
      };

      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        
        // Tạo object store cho notes
        if (!db.objectStoreNames.contains(DB_CONFIG.stores.notes.name)) {
          const notesStore = db.createObjectStore(DB_CONFIG.stores.notes.name, {
            keyPath: DB_CONFIG.stores.notes.keyPath,
            autoIncrement: DB_CONFIG.stores.notes.autoIncrement
          });
          
          // Tạo các index cho notes
          DB_CONFIG.stores.notes.indexes.forEach(index => {
            if (index.name !== 'isImportant') {
              notesStore.createIndex(index.name, index.keyPath, { unique: false });
            }
          });
        }

        // Tạo object store cho folders
        if (!db.objectStoreNames.contains(DB_CONFIG.stores.folders.name)) {
          const foldersStore = db.createObjectStore(DB_CONFIG.stores.folders.name, {
            keyPath: DB_CONFIG.stores.folders.keyPath,
            autoIncrement: DB_CONFIG.stores.folders.autoIncrement
          });
          
          // Tạo các index cho folders
          DB_CONFIG.stores.folders.indexes.forEach(index => {
            foldersStore.createIndex(index.name, index.keyPath, { unique: false });
          });
        }

        // Tạo object store cho attachments
        if (!db.objectStoreNames.contains(DB_CONFIG.stores.attachments.name)) {
          const attachmentsStore = db.createObjectStore(DB_CONFIG.stores.attachments.name, {
            keyPath: DB_CONFIG.stores.attachments.keyPath,
            autoIncrement: DB_CONFIG.stores.attachments.autoIncrement
          });
          
          // Tạo các index cho attachments
          DB_CONFIG.stores.attachments.indexes.forEach(index => {
            attachmentsStore.createIndex(index.name, index.keyPath, { unique: false });
          });
        }
      };
    });
  }

  private validateDBConnection(): void {
    if (!this.db) {
      throw new Error('Database chưa được khởi tạo. Gọi init() trước khi thực hiện thao tác.');
    }
  }

 // Phương thức chung để tạo transaction
  private createTransaction(storeName: string, mode: IDBTransactionMode = 'readonly'): IDBTransaction {
    this.validateDBConnection();
    return this.db!.transaction(storeName, mode);
  }

  // Các phương thức cho Note
  async addNote(note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Promise<number>;
  async addNote(note: Partial<Note>): Promise<number>;
  async addNote(note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'> | Partial<Note>): Promise<number> {
    const transaction = this.createTransaction(DB_CONFIG.stores.notes.name, 'readwrite');
    const store = transaction.objectStore(DB_CONFIG.stores.notes.name);
    
    // Xác định kiểu của note để xử lý đúng các trường
    const noteToAdd = {
      ...note,
      createdAt: ('createdAt' in note && note.createdAt) ? note.createdAt : new Date(),
      updatedAt: ('updatedAt' in note && note.updatedAt) ? note.updatedAt : new Date()
    };
    
    return new Promise((resolve, reject) => {
      const request = store.add(noteToAdd);
      
      request.onsuccess = () => {
        resolve(request.result as number);
      };
      
      request.onerror = () => {
        reject(request.error);
      };
    });
 }

  async getNote(id: number): Promise<Note | undefined> {
    const transaction = this.createTransaction(DB_CONFIG.stores.notes.name);
    const store = transaction.objectStore(DB_CONFIG.stores.notes.name);
    
    return new Promise((resolve, reject) => {
      const request = store.get(id);
      
      request.onsuccess = () => {
        resolve(request.result || undefined);
      };
      
      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  async getAllNotes(): Promise<Note[]> {
    const transaction = this.createTransaction(DB_CONFIG.stores.notes.name);
    const store = transaction.objectStore(DB_CONFIG.stores.notes.name);
    
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      
      request.onsuccess = () => {
        resolve(request.result);
      };
      
      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  async updateNote(id: number, note: Partial<Omit<Note, 'id' | 'createdAt'>>): Promise<void> {
    const transaction = this.createTransaction(DB_CONFIG.stores.notes.name, 'readwrite');
    const store = transaction.objectStore(DB_CONFIG.stores.notes.name);
    
    return new Promise((resolve, reject) => {
      const getRequest = store.get(id);
      
      getRequest.onsuccess = () => {
        const existingNote = getRequest.result;
        if (!existingNote) {
          reject(new Error(`Ghi chú với id ${id} không tồn tại`));
          return;
        }
        
        const updatedNote: Note = {
          ...existingNote,
          ...note,
          updatedAt: new Date()
        };
        
        const updateRequest = store.put(updatedNote);
        
        updateRequest.onsuccess = () => {
          resolve();
        };
        
        updateRequest.onerror = () => {
          reject(updateRequest.error);
        };
      };
      
      getRequest.onerror = () => {
        reject(getRequest.error);
      };
    });
  }

  async deleteNote(id: number): Promise<void> {
    const transaction = this.createTransaction(DB_CONFIG.stores.notes.name, 'readwrite');
    const store = transaction.objectStore(DB_CONFIG.stores.notes.name);
    
    return new Promise((resolve, reject) => {
      const request = store.delete(id);
      
      request.onsuccess = () => {
        resolve();
      };
      
      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  // Các phương thức cho Folder
  async addFolder(folder: Omit<Folder, 'id' | 'createdAt' | 'updatedAt'>): Promise<number> {
    const transaction = this.createTransaction(DB_CONFIG.stores.folders.name, 'readwrite');
    const store = transaction.objectStore(DB_CONFIG.stores.folders.name);
    
    const folderToAdd = {
      ...folder,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    return new Promise((resolve, reject) => {
      const request = store.add(folderToAdd);
      
      request.onsuccess = () => {
        resolve(request.result as number);
      };
      
      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  async getFolder(id: number): Promise<Folder | undefined> {
    const transaction = this.createTransaction(DB_CONFIG.stores.folders.name);
    const store = transaction.objectStore(DB_CONFIG.stores.folders.name);
    
    return new Promise((resolve, reject) => {
      const request = store.get(id);
      
      request.onsuccess = () => {
        resolve(request.result || undefined);
      };
      
      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  async getAllFolders(): Promise<Folder[]> {
    const transaction = this.createTransaction(DB_CONFIG.stores.folders.name);
    const store = transaction.objectStore(DB_CONFIG.stores.folders.name);
    
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      
      request.onsuccess = () => {
        resolve(request.result);
      };
      
      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  async updateFolder(id: number, folder: Partial<Omit<Folder, 'id' | 'createdAt'>>): Promise<void> {
    const transaction = this.createTransaction(DB_CONFIG.stores.folders.name, 'readwrite');
    const store = transaction.objectStore(DB_CONFIG.stores.folders.name);
    
    return new Promise((resolve, reject) => {
      const getRequest = store.get(id);
      
      getRequest.onsuccess = () => {
        const existingFolder = getRequest.result;
        if (!existingFolder) {
          reject(new Error(`Thư mục với id ${id} không tồn tại`));
          return;
        }
        
        const updatedFolder: Folder = {
          ...existingFolder,
          ...folder,
          updatedAt: new Date()
        };
        
        const updateRequest = store.put(updatedFolder);
        
        updateRequest.onsuccess = () => {
          resolve();
        };
        
        updateRequest.onerror = () => {
          reject(updateRequest.error);
        };
      };
      
      getRequest.onerror = () => {
        reject(getRequest.error);
      };
    });
  }

  async deleteFolder(id: number): Promise<void> {
    const transaction = this.createTransaction(DB_CONFIG.stores.folders.name, 'readwrite');
    const store = transaction.objectStore(DB_CONFIG.stores.folders.name);
    
    return new Promise((resolve, reject) => {
      const request = store.delete(id);
      
      request.onsuccess = () => {
        resolve();
      };
      
      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  // Các phương thức cho Attachment
  async addAttachment(attachment: Omit<Attachment, 'id' | 'createdAt'>): Promise<number> {
    const transaction = this.createTransaction(DB_CONFIG.stores.attachments.name, 'readwrite');
    const store = transaction.objectStore(DB_CONFIG.stores.attachments.name);
    
    const attachmentToAdd = {
      ...attachment,
      createdAt: new Date()
    };
    
    return new Promise((resolve, reject) => {
      const request = store.add(attachmentToAdd);
      
      request.onsuccess = () => {
        resolve(request.result as number);
      };
      
      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  async getAttachment(id: number): Promise<Attachment | undefined> {
    const transaction = this.createTransaction(DB_CONFIG.stores.attachments.name);
    const store = transaction.objectStore(DB_CONFIG.stores.attachments.name);
    
    return new Promise((resolve, reject) => {
      const request = store.get(id);
      
      request.onsuccess = () => {
        resolve(request.result || undefined);
      };
      
      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  async getAttachmentsByNoteId(noteId: number): Promise<Attachment[]> {
    const transaction = this.createTransaction(DB_CONFIG.stores.attachments.name);
    const store = transaction.objectStore(DB_CONFIG.stores.attachments.name);
    const index = store.index('noteId');
    
    return new Promise((resolve, reject) => {
      const request = index.getAll(IDBKeyRange.only(noteId));
      
      request.onsuccess = () => {
        resolve(request.result);
      };
      
      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  async deleteAttachment(id: number): Promise<void> {
    const transaction = this.createTransaction(DB_CONFIG.stores.attachments.name, 'readwrite');
    const store = transaction.objectStore(DB_CONFIG.stores.attachments.name);
    
    return new Promise((resolve, reject) => {
      const request = store.delete(id);
      
      request.onsuccess = () => {
        resolve();
      };
      
      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  async deleteAttachmentsByNoteId(noteId: number): Promise<void> {
    const attachments = await this.getAttachmentsByNoteId(noteId);
    const deletePromises = attachments.map(attachment => this.deleteAttachment(attachment.id!));
    await Promise.all(deletePromises);
  }
}

export default new IndexedDBManager();
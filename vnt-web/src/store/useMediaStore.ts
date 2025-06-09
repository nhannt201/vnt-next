import { create } from 'zustand';
import { MediaFile } from '@/types/media';
import { VirtualFolder } from '@/types/folder';
import {
  getVirtualFolders,
  createVirtualFolder as createFolder,
  renameVirtualFolder as renameFolder,
  deleteVirtualFolder as deleteFolder,
  moveVirtualFolder as moveFolder,
  addFileToVirtualFolder,
  getFilesFromVirtualFolder,
} from '@/actions/virtualFolderActions';
import { deleteMediaFile, updateMediaFile } from '@/actions/mediaActions';

interface MediaStore {
  // State
  folders: VirtualFolder[];
  selectedFolderId: string | null;
  mediaFiles: MediaFile[];
  selectedMedia: MediaFile | null;
  loading: boolean;
  search: string;
  debouncedSearch: string;
  pagination: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
  isUploaderOpen: boolean;
  isPreviewOpen: boolean;
  isMoveFileModalOpen: boolean;
  fileToMove: number | null;
  targetFolderId: string | null;

  // Actions
  setSelectedFolderId: (id: string | null) => void;
  setSelectedMedia: (media: MediaFile | null) => void;
  setSearch: (search: string) => void;
  setDebouncedSearch: (search: string) => void;
  setUploaderOpen: (open: boolean) => void;
  setPreviewOpen: (open: boolean) => void;
  setMoveFileModalOpen: (open: boolean) => void;
  setFileToMove: (id: number | null) => void;
  setTargetFolderId: (id: string | null) => void;

  // Thunk-like actions
  loadFolders: () => Promise<void>;
  loadFiles: () => Promise<void>;
  createFolder: (name: string, parentId?: string | null) => Promise<void>;
  renameFolder: (id: string, name: string) => Promise<void>;
  deleteFolder: (id: string) => Promise<void>;
  moveFolder: (id: string, newParentId: string | null) => Promise<void>;
  moveFile: (fileId: number, folderId: string | null) => Promise<void>;
  deleteFile: (id: number) => Promise<void>;
  updateFile: (
    id: number,
    data: { name?: string; alternativeText?: string; caption?: string }
  ) => Promise<void>;
  handlePageChange: (page: number) => void;

  // Helper functions
  getFolderById: (id: string) => VirtualFolder | undefined;
}

export const useMediaStore = create<MediaStore>((set, get) => ({
  // Initial state
  folders: [],
  selectedFolderId: null,
  mediaFiles: [],
  selectedMedia: null,
  loading: false,
  search: '',
  debouncedSearch: '',
  pagination: {
    page: 1,
    pageSize: 20,
    pageCount: 1,
    total: 0,
  },
  isUploaderOpen: false,
  isPreviewOpen: false,
  isMoveFileModalOpen: false,
  fileToMove: null,
  targetFolderId: null,

  // Simple setters
  setSelectedFolderId: (id) => set({ selectedFolderId: id }),
  setSelectedMedia: (media) => set({ selectedMedia: media }),
  setSearch: (search) => set({ search }),
  setDebouncedSearch: (search) => set({ debouncedSearch: search }),
  setUploaderOpen: (open) => set({ isUploaderOpen: open }),
  setPreviewOpen: (open) => set({ isPreviewOpen: open }),
  setMoveFileModalOpen: (open) => set({ isMoveFileModalOpen: open }),
  setFileToMove: (id) => set({ fileToMove: id }),
  setTargetFolderId: (id) => set({ targetFolderId: id }),

  // Complex actions
  loadFolders: async () => {
    try {
      set({ loading: true });
      const response = await getVirtualFolders();
      set({ folders: response.data });
    } catch (error) {
      console.error('Error loading folders:', error);
    } finally {
      set({ loading: false });
    }
  },
  loadFiles: async () => {
    const state = get();

    // Prevent duplicate calls
    if (state.loading) return;

    try {
      set({ loading: true });
      const { selectedFolderId, debouncedSearch, pagination } = get();

      const response = await getFilesFromVirtualFolder(
        selectedFolderId,
        pagination.page,
        pagination.pageSize,
        debouncedSearch || undefined
      );

      set({
        mediaFiles: response.data,
        pagination: response.meta.pagination,
      });
    } catch (error) {
      console.error('Error loading files:', error);
      set({ mediaFiles: [] });
    } finally {
      set({ loading: false });
    }
  },

  createFolder: async (name, parentId) => {
    try {
      await createFolder(name, parentId);
      await get().loadFolders();
    } catch (error) {
      console.error('Error creating folder:', error);
      throw error;
    }
  },

  renameFolder: async (id, name) => {
    try {
      await renameFolder(id, name);
      await get().loadFolders();
    } catch (error) {
      console.error('Error renaming folder:', error);
      throw error;
    }
  },

  deleteFolder: async (id) => {
    try {
      await deleteFolder(id);
      await get().loadFolders();
      // If the deleted folder was selected, reset selection
      if (get().selectedFolderId === id) {
        set({ selectedFolderId: null });
      }
    } catch (error) {
      console.error('Error deleting folder:', error);
      throw error;
    }
  },

  moveFolder: async (id, newParentId) => {
    try {
      await moveFolder(id, newParentId);
      await get().loadFolders();
    } catch (error) {
      console.error('Error moving folder:', error);
      throw error;
    }
  },

  moveFile: async (fileId, folderId) => {
    try {
      await addFileToVirtualFolder(fileId, folderId);
      await get().loadFiles();
      set({
        isMoveFileModalOpen: false,
        fileToMove: null,
        targetFolderId: null,
      });
    } catch (error) {
      console.error('Error moving file:', error);
      throw error;
    }
  },

  deleteFile: async (id) => {
    try {
      await deleteMediaFile(id);
      await get().loadFiles();
    } catch (error) {
      console.error('Error deleting file:', error);
      throw error;
    }
  },

  updateFile: async (id, data) => {
    try {
      await updateMediaFile(id, data);
      await get().loadFiles();
      // Update selected media if it's the one being updated
      const { selectedMedia } = get();
      if (selectedMedia && selectedMedia.id === id) {
        set({
          selectedMedia: {
            ...selectedMedia,
            ...data,
          },
        });
      }
    } catch (error) {
      console.error('Error updating file:', error);
      throw error;
    }
  },

  handlePageChange: (page) => {
    set({
      pagination: {
        ...get().pagination,
        page,
      },
    });
    get().loadFiles();
  },

  // Helper functions
  getFolderById: (id) => {
    return get().folders.find((folder) => folder.documentId === id);
  },
}));

export default useMediaStore;

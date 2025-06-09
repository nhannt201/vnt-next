import type {
  Document,
  DocumentResponse,
  DocumentResponseCollection,
} from './strapi';
import type { MediaFile } from './media';

// Virtual Folder interface
export interface VirtualFolder extends Document {
  name: string;
  parent?: VirtualFolder | null;
  children?: VirtualFolder[];
  media_files?: MediaFile[];
}

// API Response types
export type VirtualFolderResponse = DocumentResponseCollection<VirtualFolder>;
export type SingleVirtualFolderResponse = DocumentResponse<VirtualFolder>;

// Create data interface
export interface CreateVirtualFolderData {
  name: string;
  parent?: string | null;
}

// Update data interface
export interface UpdateVirtualFolderData {
  name?: string;
  parent?: string | null;
  media_files?: number[];
}

// Move file operation
export interface MoveFileToFolderData {
  fileId: number;
  folderId: string | null;
}

import { useState, useCallback } from 'react';
import { MediaSelectionResult } from './index';

interface UseMediaSelectionOptions {
  mediaType?: 'image' | 'video' | 'all';
  allowUpload?: boolean;
  allowSizeSelection?: boolean;
  multiple?: boolean;
  mode?: 'selection' | 'insertion';
}

export const useMediaSelection = (options: UseMediaSelectionOptions = {}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [onSelectCallback, setOnSelectCallback] = useState<
    ((result: MediaSelectionResult) => void) | null
  >(null);

  const openModal = useCallback(
    (onSelect: (result: MediaSelectionResult) => void) => {
      setOnSelectCallback(() => onSelect);
      setIsOpen(true);
    },
    []
  );

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setOnSelectCallback(null);
  }, []);

  const handleSelect = useCallback(
    (result: MediaSelectionResult) => {
      if (onSelectCallback) {
        onSelectCallback(result);
      }
      closeModal();
    },
    [onSelectCallback, closeModal]
  );

  return {
    isOpen,
    openModal,
    closeModal,
    handleSelect,
    modalProps: {
      isOpen,
      onClose: closeModal,
      onSelect: handleSelect,
      ...options,
    },
  };
};

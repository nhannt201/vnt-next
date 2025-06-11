'use client';

import { forwardRef, useImperativeHandle, useRef } from 'react';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import type { EditorConfig } from 'ckeditor5';
import {
  ClassicEditor,
  Essentials,
  Bold,
  Italic,
  Underline,
  Paragraph,
  Heading,
  Link,
  List,
  BlockQuote,
  Table,
  TableToolbar,
  Indent,
  PasteFromOffice,
  Autoformat,
  Image,
  ImageUpload,
  ImageToolbar,
  ImageStyle,
  ImageResize,
  FontSize,
  FontFamily,
  FontColor,
  FontBackgroundColor,
  Alignment,
  Strikethrough,
  HorizontalLine,
  SourceEditing,
  GeneralHtmlSupport,
} from 'ckeditor5';

import 'ckeditor5/ckeditor5.css';
import './ckeditor-custom.css';
// Import custom plugins
import CustomImageInsertPlugin from './CustomImageInsertPlugin.js';
import EnhancedLinkPlugin from './EnhancedLinkPlugin.js';

interface CKEditorClientProps {
  data: string;
  onChange: (data: string) => void;
  placeholder?: string;
  disabled?: boolean;
  onImageInsertRequest?: () => void;
}

interface CKEditorClientRef {
  handleMediaInsert: (url: string, alt?: string) => void;
}

const CKEditorClient = forwardRef<CKEditorClientRef, CKEditorClientProps>(
  (
    {
      data,
      onChange,
      placeholder = 'Nhập nội dung bài viết...',
      disabled = false,
      onImageInsertRequest,
    },
    ref
  ) => {
    const editorRef = useRef<CKEditor<ClassicEditor> | null>(null);
    const customImagePluginRef = useRef<unknown | null>(null);

    const handleMediaInsert = (url: string, alt = '') => {
      if (editorRef.current?.editor) {
        const editor = editorRef.current.editor;

        // Use imageInsert command with the correct format
        editor.execute('imageInsert', { source: url });

        // Set alt text after insertion
        const selection = editor.model.document.selection;
        const selectedElement = selection.getSelectedElement();

        if (selectedElement && selectedElement.is('element', 'imageBlock')) {
          editor.model.change((writer) => {
            writer.setAttribute('alt', alt, selectedElement);
          });
        }
      }
    };

    useImperativeHandle(
      ref,
      () => ({
        handleMediaInsert,
      }),
      []
    );
    const editorConfiguration: EditorConfig = {
      licenseKey: 'GPL',
      language: 'vi',      plugins: [
        Essentials,
        Autoformat,
        Bold,
        Italic,
        Underline,
        Strikethrough,
        Paragraph,
        Heading,
        FontSize,
        FontFamily,
        FontColor,
        FontBackgroundColor,
        Link,
        List,
        BlockQuote,
        Table,
        TableToolbar,
        Indent,
        Alignment,
        PasteFromOffice,
        Image,
        ImageUpload,
        ImageToolbar,
        ImageStyle,
        ImageResize,
        HorizontalLine,
        SourceEditing,
        GeneralHtmlSupport,
        // Custom plugins
        CustomImageInsertPlugin,
        EnhancedLinkPlugin,
      ],
      toolbar: {
        items: [
          'undo',
          'redo',
          '|',
          'sourceEditing',
          '|',
          'heading',
          '|',
          'fontFamily',
          'fontSize',
          '|',
          'bold',
          'italic',
          'underline',
          'strikethrough',
          '|',
          'fontColor',
          'fontBackgroundColor',
          '|',
          'alignment',
          '|',
          'link',
          'customImageInsert',
          'blockQuote',
          '|',
          'bulletedList',
          'numberedList',
          '|',
          'outdent',
          'indent',
          '|',
          'insertTable',
          'horizontalLine',
        ],
      },
      heading: {
        options: [
          {
            model: 'paragraph',
            title: 'Đoạn văn',
            class: 'ck-heading_paragraph',
          },
          {
            model: 'heading1',
            view: 'h1',
            title: 'Tiêu đề 1',
            class: 'ck-heading_heading1',
          },
          {
            model: 'heading2',
            view: 'h2',
            title: 'Tiêu đề 2',
            class: 'ck-heading_heading2',
          },
          {
            model: 'heading3',
            view: 'h3',
            title: 'Tiêu đề 3',
            class: 'ck-heading_heading3',
          },
          {
            model: 'heading4',
            view: 'h4',
            title: 'Tiêu đề 4',
            class: 'ck-heading_heading4',
          },
        ],
      },
      fontSize: {
        options: [
          { title: 'Rất nhỏ', model: '10px' },
          { title: 'Nhỏ', model: '12px' },
          { title: 'Mặc định', model: '14px' },
          { title: 'Lớn', model: '18px' },
          { title: 'Rất lớn', model: '24px' },
          { title: 'Cực lớn', model: '36px' },
        ],
        supportAllValues: true,
      },
      fontFamily: {
        options: [
          'default',
          'Arial, Helvetica, sans-serif',
          'Courier New, Courier, monospace',
          'Georgia, serif',
          'Lucida Sans Unicode, Lucida Grande, sans-serif',
          'Tahoma, Geneva, sans-serif',
          'Times New Roman, Times, serif',
          'Trebuchet MS, Helvetica, sans-serif',
          'Verdana, Geneva, sans-serif',
        ],
        supportAllValues: true,
      },
      fontColor: {
        colors: [
          {
            color: 'hsl(0, 0%, 0%)',
            label: 'Đen',
          },
          {
            color: 'hsl(0, 0%, 30%)',
            label: 'Xám đậm',
          },
          {
            color: 'hsl(0, 0%, 60%)',
            label: 'Xám',
          },
          {
            color: 'hsl(0, 0%, 90%)',
            label: 'Xám nhạt',
          },
          {
            color: 'hsl(0, 0%, 100%)',
            label: 'Trắng',
            hasBorder: true,
          },
          {
            color: 'hsl(0, 75%, 60%)',
            label: 'Đỏ',
          },
          {
            color: 'hsl(30, 75%, 60%)',
            label: 'Cam',
          },
          {
            color: 'hsl(60, 75%, 60%)',
            label: 'Vàng',
          },
          {
            color: 'hsl(90, 75%, 60%)',
            label: 'Xanh lá nhạt',
          },
          {
            color: 'hsl(120, 75%, 60%)',
            label: 'Xanh lá',
          },
          {
            color: 'hsl(150, 75%, 60%)',
            label: 'Xanh ngọc',
          },
          {
            color: 'hsl(180, 75%, 60%)',
            label: 'Xanh lam nhạt',
          },
          {
            color: 'hsl(210, 75%, 60%)',
            label: 'Xanh da trời',
          },
          {
            color: 'hsl(240, 75%, 60%)',
            label: 'Xanh dương',
          },
          {
            color: 'hsl(270, 75%, 60%)',
            label: 'Tím',
          },
        ],
        columns: 5,
        documentColors: 10,
      },
      fontBackgroundColor: {
        colors: [
          {
            color: 'hsl(0, 0%, 100%)',
            label: 'Trắng',
            hasBorder: true,
          },
          {
            color: 'hsl(0, 0%, 90%)',
            label: 'Xám nhạt',
          },
          {
            color: 'hsl(0, 0%, 60%)',
            label: 'Xám',
          },
          {
            color: 'hsl(0, 0%, 30%)',
            label: 'Xám đậm',
          },
          {
            color: 'hsl(0, 0%, 0%)',
            label: 'Đen',
          },
          {
            color: 'hsl(0, 75%, 60%)',
            label: 'Đỏ',
          },
          {
            color: 'hsl(30, 75%, 60%)',
            label: 'Cam',
          },
          {
            color: 'hsl(60, 75%, 60%)',
            label: 'Vàng',
          },
          {
            color: 'hsl(90, 75%, 60%)',
            label: 'Xanh lá nhạt',
          },
          {
            color: 'hsl(120, 75%, 60%)',
            label: 'Xanh lá',
          },
          {
            color: 'hsl(150, 75%, 60%)',
            label: 'Xanh ngọc',
          },
          {
            color: 'hsl(180, 75%, 60%)',
            label: 'Xanh lam nhạt',
          },
          {
            color: 'hsl(210, 75%, 60%)',
            label: 'Xanh da trời',
          },
          {
            color: 'hsl(240, 75%, 60%)',
            label: 'Xanh dương',
          },
          {
            color: 'hsl(270, 75%, 60%)',
            label: 'Tím',
          },
        ],
        columns: 5,
        documentColors: 10,
      },
      alignment: { options: ['left', 'center', 'right', 'justify'] },      htmlSupport: {
        allow: [
          {
            name: /.*/,
            attributes: true,
            classes: true,
            styles: true,
          },
          {
            name: 'a',
            attributes: ['href', 'target', 'rel', 'title'],
          },
        ],
      },
      image: {
        resizeOptions: [
          {
            name: 'resizeImage:original',
            label: 'Kích thước gốc',
            value: null,
          },
          {
            name: 'resizeImage:50',
            label: '50% chiều rộng trang',
            value: '50',
          },
          {
            name: 'resizeImage:75',
            label: '75% chiều rộng trang',
            value: '75',
          },
        ],
        toolbar: [
          'imageTextAlternative',
          '|',
          'imageStyle:inline',
          'imageStyle:wrapText',
          'imageStyle:breakText',
          '|',
          'resizeImage',
        ],
      },
      table: {
        contentToolbar: ['tableColumn', 'tableRow', 'mergeTableCells'],
        tableToolbar: ['bold', 'italic'],
      },      link: {
        addTargetToExternalLinks: true,
        defaultProtocol: 'https://',
        decorators: {
          isExternal: {
            mode: 'manual',
            label: 'Mở ở tab mới',
            attributes: {
              target: '_blank',
              rel: 'noopener noreferrer'
            }
          },
          isNofollow: {
            mode: 'manual',
            label: 'No Follow',
            attributes: {
              rel: 'nofollow'
            }
          }
        }
      },
      placeholder,
    };

    return (
      <CKEditor
        ref={editorRef}
        editor={ClassicEditor}
        config={editorConfiguration}
        data={data}
        disabled={disabled}
        onChange={(event: unknown, editor: unknown) => {
          const editorInstance = editor as { getData: () => string };
          const data = editorInstance.getData();
          onChange(data);
        }}
        onReady={(editor: unknown) => {
          // Setup custom image plugin callback
          const editorInstance = editor as {
            plugins: { get: (name: string) => unknown };
          };
          const customPlugin = editorInstance.plugins.get(
            'CustomImageInsertPlugin'
          ) as { setImageInsertCallback?: (callback: () => void) => void };

          if (
            customPlugin &&
            customPlugin.setImageInsertCallback &&
            onImageInsertRequest
          ) {
            customPlugin.setImageInsertCallback(onImageInsertRequest);
            customImagePluginRef.current = customPlugin;
          }
        }}
        onError={(error: unknown, details: unknown) => {
          const errorDetails = details as { willEditorRestart?: boolean };
          if (errorDetails.willEditorRestart) {
            console.log('Editor will restart');
          } else {
            console.error('Editor error:', error);
          }
        }}
      />
    );
  }
);

CKEditorClient.displayName = 'CKEditorClient';

export default CKEditorClient;

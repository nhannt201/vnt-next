/**
 * Enhanced Link Plugin for CKEditor 5
 * Simple plugin that enables the decorators config for Link plugin
 */

import { Plugin } from 'ckeditor5';

export default class EnhancedLinkPlugin extends Plugin {
  static get pluginName() {
    return 'EnhancedLinkPlugin';
  }

  static get requires() {
    return ['Link'];
  }

  init() {
    // Plugin được load sau Link plugin thông qua decorators config
    // Decorators sẽ tự động tạo UI cho các options rel
    console.log('Enhanced Link Plugin loaded');
  }
}

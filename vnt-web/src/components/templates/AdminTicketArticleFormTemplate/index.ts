// Export all components
export { default as FormHeader } from './components/FormHeader';
export { default as TabNavigation } from './components/TabNavigation';
export { default as ContentTab } from './components/ContentTab';
export { default as SEOTab } from './components/SEOTab';
export { default as CategoryTab } from './components/CategoryTab';
export { default as SettingsTab } from './components/SettingsTab';
export { default as CustomCSSTab } from './components/CustomCSSTab';
export { FormProvider, useFormContext } from './components/FormContext';

// Export types
export type {
  FormData,
  AdminTicketArticleFormTemplateProps,
  FormContextType,
  TabConfig,
} from './types';

// Export main component
export { default } from './AdminTicketArticleFormTemplate';

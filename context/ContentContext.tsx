import React, { createContext, useContext, useState, useEffect } from 'react';

export interface SiteContent {
  phone: string;
  whatsapp: string;
  email: string;
  servicePrice: string;
  newROPrice: string;
  newROMrp: string;
}

const defaultContent: SiteContent = {
  phone: '72890 38008',
  whatsapp: '917289038008',
  email: 'flowlifero@gmail.com',
  servicePrice: '199',
  newROPrice: '3699',
  newROMrp: '7500'
};

interface ContentContextType {
  content: SiteContent;
  isLoading: boolean;
  saveContent: (newContent: SiteContent, password: string) => Promise<{success: boolean, message: string}>;
  resetContent: () => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [isLoading, setIsLoading] = useState(true);

  // Load content from LocalStorage (Demo/Browser mode) or fallback to default
  useEffect(() => {
    const loadContent = () => {
      try {
        // 1. Try LocalStorage first (User's personal overrides)
        const stored = localStorage.getItem('site_content_v1');
        if (stored) {
          setContent({ ...defaultContent, ...JSON.parse(stored) });
        } else {
          // 2. If no local changes, use defaults
          setContent(defaultContent);
        }
      } catch (error) {
        console.error("Error loading content", error);
        setContent(defaultContent);
      } finally {
        setIsLoading(false);
      }
    };

    loadContent();
  }, []);

  // Save content to LocalStorage
  const saveContent = async (newContent: SiteContent, password: string) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    if (password !== 'admin123') {
      return { success: false, message: 'Invalid Password' };
    }

    try {
      // Save to browser memory
      localStorage.setItem('site_content_v1', JSON.stringify(newContent));
      setContent(newContent);
      return { success: true, message: 'Saved to Browser Memory!' };
    } catch (error) {
      return { success: false, message: 'Could not save.' };
    }
  };

  const resetContent = () => {
    localStorage.removeItem('site_content_v1');
    setContent(defaultContent);
  };

  return (
    <ContentContext.Provider value={{ content, isLoading, saveContent, resetContent }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (context === undefined) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};
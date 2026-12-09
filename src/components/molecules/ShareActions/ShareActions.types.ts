export interface ShareActionsProps {
  getLink: () => string;
  getSummary: () => string;
}

export type CopyStatus = 'idle' | 'summary' | 'link' | 'error';

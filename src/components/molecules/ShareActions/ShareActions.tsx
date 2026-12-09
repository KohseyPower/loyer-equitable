import { useEffect, useState } from 'react';

import { Button } from '../../atoms/Button';

import {
  ShareActionsButtons,
  ShareActionsNote,
  ShareActionsStatus,
  ShareActionsStyled,
} from './ShareActions.styles';
import type { CopyStatus, ShareActionsProps } from './ShareActions.types';

const MESSAGES: Record<CopyStatus, string> = {
  idle: '',
  summary: 'Résumé copié. Collez-le dans un message.',
  link: 'Lien copié.',
  error: 'La copie a échoué. Copiez l’adresse de la page depuis la barre du navigateur.',
};

export default function ShareActions({ getLink, getSummary }: ShareActionsProps) {
  const [status, setStatus] = useState<CopyStatus>('idle');

  useEffect(() => {
    if (status === 'idle') return;
    const timer = window.setTimeout(() => setStatus('idle'), 4000);
    return () => window.clearTimeout(timer);
  }, [status]);

  const copy = async (kind: 'summary' | 'link') => {
    try {
      await navigator.clipboard.writeText(kind === 'summary' ? getSummary() : getLink());
      setStatus(kind);
    } catch {
      setStatus('error');
    }
  };

  return (
    <ShareActionsStyled>
      <ShareActionsButtons>
        <Button onClick={() => void copy('summary')}>Copier le résumé</Button>
        <Button variant="quiet" onClick={() => void copy('link')}>
          Copier le lien
        </Button>
      </ShareActionsButtons>
      <ShareActionsStatus role="status">{MESSAGES[status]}</ShareActionsStatus>
      <ShareActionsNote>Le lien contient tous vos chiffres, revenus compris.</ShareActionsNote>
    </ShareActionsStyled>
  );
}

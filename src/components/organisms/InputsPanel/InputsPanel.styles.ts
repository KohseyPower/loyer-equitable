import styled from 'styled-components';

export const InputsPanelStyled = styled.section`
  display: grid;
  gap: ${({ theme }) => theme.spacing.lg};
`;

export const InputsPanelHeader = styled.div`
  display: grid;
  justify-items: start;
  gap: ${({ theme }) => theme.spacing.xs};
`;

export const InputsPanelTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes['2xl']};
`;

export const InputsPanelIntro = styled.p`
  color: ${({ theme }) => theme.colors.inkMuted};
`;

export const InputsPanelForm = styled.form`
  display: grid;
  gap: ${({ theme }) => theme.spacing.xl};
`;

export const InputsPanelComputed = styled.p`
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`;

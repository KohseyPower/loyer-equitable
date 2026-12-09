import styled from 'styled-components';

export const FormSectionStyled = styled.fieldset`
  min-width: 0;
  padding-top: ${({ theme }) => theme.spacing.lg};
  border: 0;
  border-top: 1px solid ${({ theme }) => theme.colors.hairline};
`;

export const FormSectionTitle = styled.legend`
  float: left;
  width: 100%;
  margin-bottom: ${({ theme }) => theme.spacing.md};
  padding: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme }) => theme.fontSizes.xl};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: ${({ theme }) => theme.lineHeights.snug};

  & + * {
    clear: both;
  }
`;

export const FormSectionDescription = styled.p`
  max-width: ${({ theme }) => theme.measures.prose};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`;

export const FormSectionBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

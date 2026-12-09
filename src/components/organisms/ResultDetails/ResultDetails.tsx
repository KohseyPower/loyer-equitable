import type { CostKey } from '../../../domain/costLabels';
import { displayName, formatEuro, formatNumber } from '../../../utils';
import { Comparison } from '../../molecules/Comparison';
import { CostTable } from '../../molecules/CostTable';
import { EvolutionChart } from '../../molecules/EvolutionChart';

import {
  ResultDetailsChart,
  ResultDetailsGrid,
  ResultDetailsNote,
  ResultDetailsStyled,
  ResultDetailsTitle,
} from './ResultDetails.styles';
import type { ResultDetailsProps } from './ResultDetails.types';

export default function ResultDetails({ inputs, result }: ResultDetailsProps) {
  const owner = displayName(inputs.ownerName, 'owner');
  const partner = displayName(inputs.partnerName, 'partner');
  const { current, partnerShare, naive, loan, projection } = result;
  const hasLoan = loan.remainingMonths > 0;

  const details: Partial<Record<CostKey, string>> = {
    interest: 'Moyenne des 12 prochains mois',
    propertyTax: `${formatEuro(inputs.propertyTax)} par an`,
    maintenance: `${formatNumber(inputs.maintenanceRate, 2)} % de la valeur par an`,
    opportunityCost: `${formatNumber(inputs.opportunityRate, 2)} % par an sur ${formatEuro(current.equity)}`,
  };

  return (
    <ResultDetailsStyled aria-labelledby="detail-titre">
      <ResultDetailsTitle id="detail-titre">D’où vient ce montant</ResultDetailsTitle>
      <ResultDetailsGrid>
        <CostTable
          costs={current.costs}
          details={details}
          principal={current.principal}
          floor={current.floor}
          ceiling={current.ceiling}
          marketRent={inputs.marketRent}
          share={partnerShare}
          ownerName={owner}
          partnerName={partner}
        />
        <Comparison
          naive={naive}
          suggestion={current.suggestion}
          share={partnerShare}
          hasLoan={hasLoan}
          ownerName={owner}
          partnerName={partner}
        />
      </ResultDetailsGrid>
      <ResultDetailsChart>
        {hasLoan ? (
          <EvolutionChart projection={projection} loanRemainingMonths={loan.remainingMonths} partnerName={partner} />
        ) : (
          <ResultDetailsNote>
            Sans crédit en cours, la participation reste la même d’une année sur l’autre, à euros constants.
          </ResultDetailsNote>
        )}
      </ResultDetailsChart>
    </ResultDetailsStyled>
  );
}

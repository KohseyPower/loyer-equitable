import { COST_KEYS, COST_LABELS } from '../../../domain/costLabels';
import { deName, formatEuro, formatPercent } from '../../../utils';

import {
  CostTableDetail,
  CostTableKey,
  CostTableNote,
  CostTableShareLabel,
  CostTableShareRow,
  CostTableStyled,
  CostTableTable,
} from './CostTable.styles';
import type { CostTableProps } from './CostTable.types';

export default function CostTable(props: CostTableProps) {
  const { costs, details, principal, floor, ceiling, marketRent, share, ownerName, partnerName } = props;
  const partnerShare = `Part ${deName(partnerName)} (${formatPercent(share)})`;
  const visibleKeys = COST_KEYS.filter((key) => costs[key] >= 0.5);

  return (
    <CostTableStyled>
      <CostTableTable>
        <caption>Ce que le logement coûte à {ownerName}, par mois</caption>
        <tbody>
          {visibleKeys.map((key) => (
            <tr key={key}>
              <th scope="row">
                {COST_LABELS[key]}
                {details[key] && <CostTableDetail>{details[key]}</CostTableDetail>}
              </th>
              <td>{formatEuro(costs[key])}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Coûts irrécupérables</th>
            <td>{formatEuro(costs.total)}</td>
          </tr>
          <CostTableShareRow>
            <th scope="row">
              <CostTableShareLabel>
                <CostTableKey $series="floor" aria-hidden="true" />
                {partnerShare}
              </CostTableShareLabel>
            </th>
            <td>{formatEuro(floor)}</td>
          </CostTableShareRow>
        </tfoot>
      </CostTableTable>

      {marketRent > 0 && (
        <CostTableTable>
          <caption>Ce que coûterait ce logement en location, par mois</caption>
          <tbody>
            <tr>
              <th scope="row">Loyer de marché, charges comprises</th>
              <td>{formatEuro(marketRent)}</td>
            </tr>
          </tbody>
          <tfoot>
            <CostTableShareRow>
              <th scope="row">
                <CostTableShareLabel>
                  <CostTableKey $series="ceiling" aria-hidden="true" />
                  {partnerShare}
                </CostTableShareLabel>
              </th>
              <td>{formatEuro(ceiling)}</td>
            </CostTableShareRow>
          </tfoot>
        </CostTableTable>
      )}

      {principal >= 0.5 && (
        <CostTableNote>
          Le capital remboursé, {formatEuro(principal)} par mois en moyenne sur les 12 prochains mois, n’est pas
          compté : il ne coûte rien à {ownerName}, il s’ajoute à son patrimoine.
        </CostTableNote>
      )}
    </CostTableStyled>
  );
}

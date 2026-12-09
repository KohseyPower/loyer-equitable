import { NAME_MAX_LENGTH, NUMBER_LIMITS } from '../../../domain/sanitize';
import type { ShareMode } from '../../../domain/types';
import { deName, displayName, formatEuro, formatMonth, formatPercent } from '../../../utils';
import { Button } from '../../atoms/Button';
import { FieldGrid } from '../../atoms/FieldGrid';
import { MonthPicker } from '../../atoms/MonthPicker';
import { NumberField } from '../../atoms/NumberField';
import { SegmentedControl, type SegmentedOption } from '../../atoms/SegmentedControl';
import { TextField } from '../../atoms/TextField';
import { Toggle } from '../../atoms/Toggle';
import { FormSection } from '../../molecules/FormSection';

import {
  InputsPanelComputed,
  InputsPanelForm,
  InputsPanelHeader,
  InputsPanelIntro,
  InputsPanelStyled,
  InputsPanelTitle,
} from './InputsPanel.styles';
import type { InputsPanelProps } from './InputsPanel.types';

const SHARE_OPTIONS: readonly SegmentedOption<ShareMode>[] = [
  { value: 'equal', label: 'À parts égales' },
  { value: 'income', label: 'Selon les revenus' },
  { value: 'custom', label: 'Sur mesure' },
];

const FIRST_LOAN_YEAR = 1980;

export default function InputsPanel({ inputs, update, result, isExample, onReset }: InputsPanelProps) {
  const owner = displayName(inputs.ownerName, 'owner');
  const partner = displayName(inputs.partnerName, 'partner');
  const { loan } = result;

  const loanSummary =
    loan.remainingMonths > 0 && loan.endMonth
      ? `Mensualité hors assurance : ${formatEuro(loan.payment)}. Dernière échéance : ${formatMonth(loan.endMonth)}.`
      : loan.endMonth
        ? `Ce crédit est remboursé depuis ${formatMonth(loan.endMonth)} : il n’entre plus dans le calcul.`
        : null;

  const shareSummary = result.shareFallback
    ? 'Indiquez au moins un revenu. En attendant, la répartition se fait à parts égales.'
    : `${partner} prend en charge ${formatPercent(result.partnerShare)} des coûts et du loyer de marché.`;

  return (
    <InputsPanelStyled aria-labelledby="saisie-titre">
      <InputsPanelHeader>
        <InputsPanelTitle id="saisie-titre">Vos chiffres</InputsPanelTitle>
        <InputsPanelIntro>
          {isExample
            ? 'Les valeurs affichées sont un exemple : remplacez-les par les vôtres.'
            : 'Le résultat se met à jour à chaque saisie.'}
        </InputsPanelIntro>
        {!isExample && (
          <Button variant="link" onClick={onReset}>
            Revenir à l’exemple
          </Button>
        )}
      </InputsPanelHeader>

      <InputsPanelForm noValidate onSubmit={(event) => event.preventDefault()}>
        <FormSection title="Vous deux">
          <FieldGrid>
            <TextField
              id="owner-name"
              label="Propriétaire"
              placeholder="Prénom"
              maxLength={NAME_MAX_LENGTH}
              value={inputs.ownerName}
              onChange={(value) => update('ownerName', value)}
            />
            <TextField
              id="partner-name"
              label="Partenaire qui emménage"
              placeholder="Prénom"
              maxLength={NAME_MAX_LENGTH}
              value={inputs.partnerName}
              onChange={(value) => update('partnerName', value)}
            />
          </FieldGrid>
        </FormSection>

        <FormSection title="Le logement">
          <FieldGrid>
            <NumberField
              id="property-value"
              label="Valeur actuelle"
              unit="€"
              unitLabel="euros"
              max={NUMBER_LIMITS.propertyValue.max}
              value={inputs.propertyValue}
              onChange={(value) => update('propertyValue', value)}
              hint="Une estimation suffit : prix au m² du quartier multiplié par la surface."
            />
            <NumberField
              id="market-rent"
              label="Loyer de marché"
              unit="€/mois"
              unitLabel="euros par mois"
              max={NUMBER_LIMITS.marketRent.max}
              value={inputs.marketRent}
              onChange={(value) => update('marketRent', value)}
              hint="Ce qu’un locataire paierait pour ce logement, charges comprises. Comparez avec des annonces proches."
            />
          </FieldGrid>
        </FormSection>

        <FormSection title="Le crédit">
          <Toggle
            id="has-loan"
            label="Un crédit est en cours"
            checked={inputs.hasLoan}
            onChange={(checked) => update('hasLoan', checked)}
          />
          {inputs.hasLoan && (
            <>
              <FieldGrid>
                <NumberField
                  id="loan-amount"
                  label="Montant emprunté"
                  unit="€"
                  unitLabel="euros"
                  max={NUMBER_LIMITS.loanAmount.max}
                  value={inputs.loanAmount}
                  onChange={(value) => update('loanAmount', value)}
                />
                <NumberField
                  id="loan-rate"
                  label="Taux nominal"
                  unit="%"
                  unitLabel="pour cent par an"
                  decimals={2}
                  max={NUMBER_LIMITS.loanRate.max}
                  value={inputs.loanRate}
                  onChange={(value) => update('loanRate', value)}
                  hint="Hors assurance, indiqué dans l’offre de prêt."
                />
                <NumberField
                  id="loan-years"
                  label="Durée"
                  unit="ans"
                  min={NUMBER_LIMITS.loanYears.min}
                  max={NUMBER_LIMITS.loanYears.max}
                  value={inputs.loanYears}
                  onChange={(value) => update('loanYears', value)}
                />
                <MonthPicker
                  id="loan-start"
                  label="Première échéance"
                  minYear={FIRST_LOAN_YEAR}
                  maxYear={new Date().getFullYear() + 2}
                  value={inputs.loanStart}
                  onChange={(value) => update('loanStart', value)}
                />
                <NumberField
                  id="loan-insurance"
                  label="Assurance emprunteur"
                  unit="€/mois"
                  unitLabel="euros par mois"
                  decimals={2}
                  max={NUMBER_LIMITS.loanInsurance.max}
                  value={inputs.loanInsurance}
                  onChange={(value) => update('loanInsurance', value)}
                />
              </FieldGrid>
              {loanSummary && <InputsPanelComputed>{loanSummary}</InputsPanelComputed>}
            </>
          )}
        </FormSection>

        <FormSection title={`Les charges ${deName(owner)}`}>
          <FieldGrid>
            <NumberField
              id="property-tax"
              label="Taxe foncière"
              unit="€/an"
              unitLabel="euros par an"
              max={NUMBER_LIMITS.propertyTax.max}
              value={inputs.propertyTax}
              onChange={(value) => update('propertyTax', value)}
              hint="Le montant annuel de l’avis d’imposition."
            />
            <NumberField
              id="condo-fees"
              label="Charges de copropriété"
              unit="€/mois"
              unitLabel="euros par mois"
              max={NUMBER_LIMITS.condoFees.max}
              value={inputs.condoFees}
              onChange={(value) => update('condoFees', value)}
              hint="0 pour une maison individuelle."
            />
            <NumberField
              id="home-insurance"
              label="Assurance habitation"
              unit="€/mois"
              unitLabel="euros par mois"
              decimals={2}
              max={NUMBER_LIMITS.homeInsurance.max}
              value={inputs.homeInsurance}
              onChange={(value) => update('homeInsurance', value)}
              hint="Le contrat multirisque habitation de ce logement."
            />
            <NumberField
              id="maintenance-rate"
              label="Entretien et travaux"
              unit="%/an"
              unitLabel="pour cent de la valeur par an"
              decimals={2}
              max={NUMBER_LIMITS.maintenanceRate.max}
              value={inputs.maintenanceRate}
              onChange={(value) => update('maintenanceRate', value)}
              hint="Provision moyenne : environ 0,5 % de la valeur pour un appartement, 1 à 1,5 % pour une maison."
            />
          </FieldGrid>
        </FormSection>

        <FormSection
          title="La répartition"
          description="La même répartition s’applique aux coûts et au loyer de marché."
        >
          <SegmentedControl
            name="share-mode"
            legend="Comment partager ?"
            options={SHARE_OPTIONS}
            value={inputs.shareMode}
            onChange={(value) => update('shareMode', value)}
          />
          {inputs.shareMode === 'income' && (
            <>
              <FieldGrid>
                <NumberField
                  id="owner-income"
                  label={`Revenu net mensuel ${deName(owner)}`}
                  unit="€/mois"
                  unitLabel="euros par mois"
                  max={NUMBER_LIMITS.ownerIncome.max}
                  value={inputs.ownerIncome}
                  onChange={(value) => update('ownerIncome', value)}
                />
                <NumberField
                  id="partner-income"
                  label={`Revenu net mensuel ${deName(partner)}`}
                  unit="€/mois"
                  unitLabel="euros par mois"
                  max={NUMBER_LIMITS.partnerIncome.max}
                  value={inputs.partnerIncome}
                  onChange={(value) => update('partnerIncome', value)}
                />
              </FieldGrid>
              <InputsPanelComputed>{shareSummary}</InputsPanelComputed>
            </>
          )}
          {inputs.shareMode === 'custom' && (
            <FieldGrid>
              <NumberField
                id="custom-share"
                label={`Part ${deName(partner)}`}
                unit="%"
                unitLabel="pour cent"
                max={NUMBER_LIMITS.customPartnerShare.max}
                value={inputs.customPartnerShare}
                onChange={(value) => update('customPartnerShare', value)}
                hint={`${owner} prend en charge le reste.`}
              />
            </FieldGrid>
          )}
        </FormSection>

        <FormSection title="Option avancée">
          <Toggle
            id="opportunity-cost"
            label="Compter le rendement de l’apport"
            checked={inputs.includeOpportunityCost}
            onChange={(checked) => update('includeOpportunityCost', checked)}
            description="L’argent immobilisé dans le bien (sa valeur moins le capital restant dû) pourrait rapporter ailleurs. L’option ajoute ce manque à gagner aux coûts."
          />
          {inputs.includeOpportunityCost && (
            <FieldGrid>
              <NumberField
                id="opportunity-rate"
                label="Rendement annuel"
                unit="%"
                unitLabel="pour cent par an"
                decimals={2}
                max={NUMBER_LIMITS.opportunityRate.max}
                value={inputs.opportunityRate}
                onChange={(value) => update('opportunityRate', value)}
                hint="Net de la hausse attendue des prix de l’immobilier. 2 % est une hypothèse prudente."
              />
            </FieldGrid>
          )}
        </FormSection>
      </InputsPanelForm>
    </InputsPanelStyled>
  );
}

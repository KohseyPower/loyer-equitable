import { useId, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { useTheme } from 'styled-components';

import { useElementWidth } from '../../../hooks';
import { formatEuro, formatPeriod } from '../../../utils';

import {
  EvolutionChartAreaKey,
  EvolutionChartDetails,
  EvolutionChartFrame,
  EvolutionChartHeader,
  EvolutionChartLegend,
  EvolutionChartLineKey,
  EvolutionChartStyled,
  EvolutionChartSubtitle,
  EvolutionChartSvg,
  EvolutionChartTableWrapper,
  EvolutionChartTitle,
  EvolutionChartTooltip,
  EvolutionChartTooltipNote,
  EvolutionChartTooltipRow,
  EvolutionChartTooltipTitle,
  EvolutionChartVisuallyHidden,
} from './EvolutionChart.styles';
import type { EvolutionChartProps, SeriesKey } from './EvolutionChart.types';
import { bandPath, endLabelsFit, labelStep, linePath, niceScale, SERIES } from './utils/EvolutionChart';

const WIDE_BREAKPOINT = 600;

export default function EvolutionChart({ projection, loanRemainingMonths, partnerName }: EvolutionChartProps) {
  const theme = useTheme();
  const [frameRef, width] = useElementWidth<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const baseId = useId();
  const titleId = `${baseId}-title`;
  const descriptionId = `${baseId}-description`;
  const helpId = `${baseId}-help`;

  const count = projection.length;
  const wide = width >= WIDE_BREAKPOINT;
  const height = wide ? 300 : 240;
  const margin = { top: 28, right: wide ? 156 : 16, bottom: 32, left: 60 };
  const innerWidth = Math.max(0, width - margin.left - margin.right);
  const innerHeight = height - margin.top - margin.bottom;

  const maxValue = Math.max(0, ...projection.flatMap((year) => [year.floor, year.ceiling, year.suggestion]));
  const scale = niceScale(maxValue);
  const x = (index: number) => (count <= 1 ? innerWidth / 2 : (index / (count - 1)) * innerWidth);
  const y = (value: number) => innerHeight - (value / scale.max) * innerHeight;
  const pointsOf = (key: SeriesKey) => projection.map((year, index) => ({ x: x(index), y: y(year[key]) }));

  const band = bandPath(
    pointsOf('ceiling'),
    projection.map((year, index) => ({ x: x(index), y: y(Math.min(year.floor, year.ceiling)) })),
  );

  const loanEndOffset = loanRemainingMonths / 12;
  const loanEndX =
    count > 1 && loanRemainingMonths > 0 && loanEndOffset <= count - 1
      ? (loanEndOffset / (count - 1)) * innerWidth
      : null;

  const step = labelStep(count, innerWidth);
  const last = projection[count - 1];
  // Étiquettes en bout de courbe seulement si la place le permet ; sinon la légende et l'infobulle suffisent.
  const endPoint =
    wide && last !== undefined && endLabelsFit(SERIES.map((series) => y(last[series.key]))) ? last : undefined;

  const activeYear = active === null ? undefined : projection[active];
  const describe = (index: number) => {
    const year = projection[index];
    if (!year) return '';
    return (
      `${formatPeriod(year.startMonth)} : participation ${formatEuro(year.suggestion)}, ` +
      `part des coûts ${formatEuro(year.floor)}, part du loyer de marché ${formatEuro(year.ceiling)}.`
    );
  };

  const handlePointer = (event: PointerEvent<HTMLDivElement>) => {
    if (innerWidth <= 0 || count === 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - rect.left - margin.left) / innerWidth;
    setActive(Math.round(Math.min(1, Math.max(0, ratio)) * (count - 1)));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      setActive(null);
      return;
    }
    const moves: Record<string, (current: number) => number> = {
      ArrowRight: (current) => Math.min(count - 1, current + 1),
      ArrowLeft: (current) => Math.max(0, current - 1),
      Home: () => 0,
      End: () => count - 1,
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    const next = active === null ? 0 : move(active);
    setActive(next);
    setAnnouncement(describe(next));
  };

  const tooltipRows = activeYear
    ? SERIES.map((series) => ({ series, value: activeYear[series.key] })).sort((a, b) => b.value - a.value)
    : [];

  return (
    <EvolutionChartStyled>
      <EvolutionChartHeader>
        <EvolutionChartTitle id={titleId}>Évolution d’année en année</EvolutionChartTitle>
        <EvolutionChartSubtitle id={descriptionId}>
          Montants par mois pour {partnerName}, à euros constants. Chaque point couvre les 12 mois qui suivent sa
          date.
        </EvolutionChartSubtitle>
        <EvolutionChartLegend>
          {SERIES.map((series) => (
            <li key={series.key}>
              <EvolutionChartLineKey style={{ background: theme.colors[series.color] }} aria-hidden="true" />
              {series.label}
            </li>
          ))}
          <li>
            <EvolutionChartAreaKey aria-hidden="true" />
            Écart à partager
          </li>
        </EvolutionChartLegend>
      </EvolutionChartHeader>

      <EvolutionChartFrame
        ref={frameRef}
        style={{ height }}
        tabIndex={0}
        role="group"
        aria-labelledby={titleId}
        aria-describedby={`${descriptionId} ${helpId}`}
        onKeyDown={handleKeyDown}
        onPointerMove={handlePointer}
        onPointerDown={handlePointer}
        onPointerLeave={() => setActive(null)}
        onBlur={() => setActive(null)}
      >
        {width > 0 && (
          <EvolutionChartSvg width={width} height={height} aria-hidden="true" focusable="false">
            <g transform={`translate(${margin.left},${margin.top})`}>
              {scale.ticks.map((tick) => (
                <g key={tick}>
                  <line
                    x1={0}
                    x2={innerWidth}
                    y1={y(tick)}
                    y2={y(tick)}
                    style={{ stroke: tick === 0 ? theme.colors.axis : theme.colors.grid }}
                  />
                  <text className="tick" x={-10} y={y(tick)} dy="0.32em" textAnchor="end">
                    {formatEuro(tick)}
                  </text>
                </g>
              ))}

              {projection.map((year, index) =>
                index % step === 0 ? (
                  <text key={year.startMonth} className="tick" x={x(index)} y={innerHeight + 22} textAnchor="middle">
                    {year.startMonth.slice(0, 4)}
                  </text>
                ) : null,
              )}

              {loanEndX !== null && (
                <g>
                  <line x1={loanEndX} x2={loanEndX} y1={-6} y2={innerHeight} style={{ stroke: theme.colors.axis }} />
                  <text
                    x={loanEndX > innerWidth - 96 ? loanEndX - 6 : loanEndX + 6}
                    y={-10}
                    textAnchor={loanEndX > innerWidth - 96 ? 'end' : 'start'}
                  >
                    Fin du crédit
                  </text>
                </g>
              )}

              <path d={band} style={{ fill: theme.colors.accentWash }} />

              {SERIES.map((series) => (
                <path
                  key={series.key}
                  d={linePath(pointsOf(series.key))}
                  fill="none"
                  strokeWidth={2}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  style={{ stroke: theme.colors[series.color] }}
                />
              ))}

              {endPoint &&
                SERIES.map((series) => (
                  <g key={series.key}>
                    <circle
                      cx={x(count - 1)}
                      cy={y(endPoint[series.key])}
                      r={4}
                      strokeWidth={2}
                      style={{ fill: theme.colors[series.color], stroke: theme.colors.sheet }}
                    />
                    <text className="end-label" x={x(count - 1) + 12} y={y(endPoint[series.key])} dy="0.32em">
                      <tspan className="end-value">{formatEuro(endPoint[series.key])}</tspan> {series.short}
                    </text>
                  </g>
                ))}

              {activeYear && active !== null && (
                <g>
                  <line
                    x1={x(active)}
                    x2={x(active)}
                    y1={0}
                    y2={innerHeight}
                    strokeWidth={1}
                    style={{ stroke: theme.colors.inkMuted }}
                  />
                  {SERIES.map((series) => (
                    <circle
                      key={series.key}
                      cx={x(active)}
                      cy={y(activeYear[series.key])}
                      r={4.5}
                      strokeWidth={2}
                      style={{ fill: theme.colors[series.color], stroke: theme.colors.sheet }}
                    />
                  ))}
                </g>
              )}
            </g>
          </EvolutionChartSvg>
        )}

        {activeYear && active !== null && (
          <EvolutionChartTooltip
            style={{ left: margin.left + x(active), top: margin.top }}
            $flip={x(active) > innerWidth * 0.55}
          >
            <EvolutionChartTooltipTitle>{formatPeriod(activeYear.startMonth)}</EvolutionChartTooltipTitle>
            {tooltipRows.map(({ series, value }) => (
              <EvolutionChartTooltipRow key={series.key}>
                <EvolutionChartLineKey style={{ background: theme.colors[series.color] }} aria-hidden="true" />
                <strong>{formatEuro(value)}</strong>
                <span>{series.label}</span>
              </EvolutionChartTooltipRow>
            ))}
            <EvolutionChartTooltipNote>
              Intérêts du crédit : {formatEuro(activeYear.costs.interest)} par mois
            </EvolutionChartTooltipNote>
          </EvolutionChartTooltip>
        )}
      </EvolutionChartFrame>

      <EvolutionChartVisuallyHidden id={helpId}>
        Flèches gauche et droite pour parcourir les années.
      </EvolutionChartVisuallyHidden>
      <EvolutionChartVisuallyHidden aria-live="polite">{announcement}</EvolutionChartVisuallyHidden>

      <EvolutionChartDetails>
        <summary>Afficher les valeurs année par année</summary>
        <EvolutionChartTableWrapper tabIndex={0} role="region" aria-label="Valeurs année par année">
          <table>
            <thead>
              <tr>
                <th scope="col">Période</th>
                <th scope="col">Part des coûts</th>
                <th scope="col">Participation</th>
                <th scope="col">Part du loyer de marché</th>
                <th scope="col">Intérêts du crédit</th>
              </tr>
            </thead>
            <tbody>
              {projection.map((year) => (
                <tr key={year.startMonth}>
                  <th scope="row">{formatPeriod(year.startMonth)}</th>
                  <td>{formatEuro(year.floor)}</td>
                  <td>{formatEuro(year.suggestion)}</td>
                  <td>{formatEuro(year.ceiling)}</td>
                  <td>{formatEuro(year.costs.interest)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </EvolutionChartTableWrapper>
      </EvolutionChartDetails>
    </EvolutionChartStyled>
  );
}

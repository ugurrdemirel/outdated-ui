import type { ReactNode } from "react";

export type BarState = "ok" | "fail" | "nodata";

export interface BarChartBar {
  /** Value in the chart's unit; rendered height is proportional to `max`. */
  value: number;
  state?: BarState;
  /** Native `title` tooltip — the era had no JS chart libs here, and that's the point. */
  title?: string;
}

export interface BarChartRegion {
  /** Left edge as a fraction of the plot width (0–1). */
  start: number;
  /** Width as a fraction of the plot width (0–1). */
  width: number;
  /** Small label centered at the top of the region, e.g. `"outage · 09:41"`. */
  label?: string;
}

/**
 * A pure-CSS bar chart with dashed gridlines, y-axis labels, outlined
 * regions and native `title` tooltips. Server-renderable down to the
 * last pixel; there is no chart library and never will be.
 */
export function BarChart({
  bars,
  max,
  unit = "ms",
  height = 150,
  yTickCount = 4,
  regions = [],
  xLabels = [],
  "aria-label": ariaLabel,
}: {
  bars: BarChartBar[];
  /** Value the plot reaches at its top edge (e.g. `600`). */
  max: number;
  unit?: string;
  /** Plot height in px. */
  height?: number;
  /** Number of y-axis ticks including zero. */
  yTickCount?: number;
  regions?: BarChartRegion[];
  xLabels?: ReactNode[];
  "aria-label"?: string;
}) {
  const step = height / (yTickCount - 1);
  const ticks = Array.from({ length: yTickCount }, (_, i) => Math.round((max / (yTickCount - 1)) * i));

  return (
    <div className="oui-chart">
      <div className="oui-chart-canvas">
        <div className="oui-chart-y" style={{ height }} aria-hidden="true">
          {ticks.map((tick, i) => (
            <span key={tick} style={{ bottom: i * step - 4 }}>
              {tick}
            </span>
          ))}
        </div>
        <div
          className="oui-chart-plot"
          role="img"
          aria-label={ariaLabel ?? `Bar chart of ${bars.length} values in ${unit}.`}
          style={{ height }}
        >
          {ticks.slice(0, -1).map((tick, i) => (
            <div
              key={tick}
              className="oui-gridline"
              style={{ bottom: (i + 1) * step }}
              aria-hidden="true"
            />
          ))}
          {regions.map((region, i) => (
            <div
              key={i}
              className="oui-chart-region"
              style={{
                left: `${region.start * 100}%`,
                width: `${region.width * 100}%`,
              }}
            >
              {region.label ? <em>{region.label}</em> : null}
            </div>
          ))}
          <div className="oui-chart-bars">
            {bars.map((bar, i) => {
              const state = bar.state ?? "ok";
              const h = Math.max(
                state === "nodata" ? 3 : 2,
                Math.round((bar.value / max) * height),
              );
              return (
                <div
                  key={i}
                  className={`oui-bar oui-bar--${state}`}
                  style={{ height: h }}
                  title={bar.title}
                />
              );
            })}
          </div>
        </div>
      </div>
      {xLabels.length > 0 ? (
        <div className="oui-chart-x" aria-hidden="true">
          {xLabels.map((label, i) => (
            <span key={i}>{label}</span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Legend with gradient swatches for the panel head. */
export function ChartLegend({
  items,
}: {
  items: { state: "ok" | "fail"; label: ReactNode }[];
}) {
  return (
    <span className="oui-legend">
      {items.map((item, i) => (
        <span key={i}>
          <i className={`oui-swatch oui-swatch--${item.state}`} aria-hidden="true" />
          {item.label}
        </span>
      ))}
    </span>
  );
}

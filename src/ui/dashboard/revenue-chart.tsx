import styles from './revenue-chart.module.css';
import { generateYAxis } from '@/lib/utils';
import { CalendarIcon } from '@heroicons/react/24/outline';
import { lusitana } from '@/ui/fonts';
import { getRevenue } from '@/model/data';

// This component is representational only.
// For data visualization UI, check out:
// https://www.tremor.so/
// https://www.chartjs.org/
// https://airbnb.io/visx/

export default async function RevenueChart() {
  const revenue = await getRevenue();

  const chartHeight = 350;
  const { yAxisLabels, topLabel } = generateYAxis(revenue);

  if (!revenue || revenue.length === 0) {
    return <p className={styles.empty}>No hay datos disponibles.</p>;
  }

  return (
    <div className={styles.chart}>
      <h2 className={`${lusitana.className} ${styles.title}`}>
        Ingresos recientes
      </h2>
      <div className={styles.surface}>
        <div className={styles.grid}>
          {/* y-axis */}
          <div
            className={styles.axis}
            style={{ height: `${chartHeight}px` }}
          >
            {yAxisLabels.map((label) => (
              <p key={label}>{label}</p>
            ))}
          </div>

          {revenue.map((month) => (
            <div key={month.month} className={styles.month}>
              {/* bars */}
              <div
                className={styles.bar}
                style={{
                  height: `${(chartHeight / topLabel) * month.revenue}px`,
                }}
              ></div>
              {/* x-axis */}
              <p className={styles.monthLabel}>
                {month.month}
              </p>
            </div>
          ))}
        </div>
        <div className={styles.footer}>
          <CalendarIcon className={styles.icon} />
          <h3 className={styles.caption}>Últimos 12 meses</h3>
        </div>
      </div>
    </div>
  );
}

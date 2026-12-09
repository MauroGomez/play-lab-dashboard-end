import { CalendarIcon } from '@heroicons/react/24/outline';
import type { Revenue } from '../../model/definitions';
import styles from './revenue-chart.module.css';

export default function RevenueChart({ revenue }: { revenue: Revenue[] }) {
  return (
    <section className={styles.chart}>
      <h2 className={styles.title}>Ingresos recientes</h2>
      <div className={styles.surface}>
        <div className={styles.scrollContainer}>
          <div className={styles.grid}>
            <div className={styles.axis}>
              {[5000, 4000, 3000, 2000, 1000, 0].map((amount) => (
                <span key={amount}>${amount}</span>
              ))}
            </div>
            <div className={styles.months}>
              {revenue.map((month) => (
                <div key={month.month} className={styles.month}>
                  <div className={styles.barArea}>
                    <div
                      className={styles.bar}
                      style={{ height: `${(month.revenue / 5000) * 350}px` }}
                      title={`${month.month}: $${month.revenue}`}
                    />
                  </div>
                  <p className={styles.monthLabel}>{month.month}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.footer}>
          <CalendarIcon className={styles.icon} aria-hidden="true" />
          <p>Últimos 12 meses</p>
        </div>
      </div>
    </section>
  );
}

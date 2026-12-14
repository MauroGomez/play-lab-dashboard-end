import styles from './skeletons.module.css';
// Loading animation
const shimmer =
  styles.shimmer;

export function CardSkeleton() {
  return (
    <div
      className={`${shimmer} ${styles.card}`}
    >
      <div className={styles.cardHeader}>
        <div className={styles.cardIcon} />
        <div className={styles.cardTitle} />
      </div>
      <div className={styles.cardBody}>
        <div className={styles.cardValue} />
      </div>
    </div>
  );
}

export function CardsSkeleton() {
  return (
    <>
      <CardSkeleton />
      <CardSkeleton />
      <CardSkeleton />
      <CardSkeleton />
    </>
  );
}

export function RevenueChartSkeleton() {
  return (
    <div className={`${shimmer} ${styles.chart}`}>
      <div className={styles.sectionTitle} />
      <div className={styles.chartSurface}>
        <div className={styles.chartGrid} />
        <div className={styles.footer}>
          <div className={styles.footerIcon} />
          <div className={styles.footerCaption} />
        </div>
      </div>
    </div>
  );
}

export function TransactionSkeleton() {
  return (
    <div className={styles.transaction}>
      <div className={styles.userInfo}>
        <div className={styles.avatar} />
        <div className={styles.userDetails}>
          <div className={styles.userName} />
          <div className={styles.shortText} />
        </div>
      </div>
      <div className={styles.shortText} />
    </div>
  );
}

export function LatestTransactionsSkeleton() {
  return (
    <div
      className={`${shimmer} ${styles.latestTransactions}`}
    >
      <div className={styles.sectionTitle} />
      <div className={styles.transactionsSurface}>
        <div className={styles.transactionsList}>
          <TransactionSkeleton />
          <TransactionSkeleton />
          <TransactionSkeleton />
          <TransactionSkeleton />
          <TransactionSkeleton />
        </div>
        <div className={styles.footer}>
          <div className={styles.footerIcon} />
          <div className={styles.footerCaption} />
        </div>
      </div>
    </div>
  );
}

export default function DashboardSkeleton() {
  return (
    <>
      <div
        className={`${shimmer} ${styles.dashboardTitle}`}
      />
      <div className={styles.cards}>
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
      <div className={styles.charts}>
        <RevenueChartSkeleton />
        <LatestTransactionsSkeleton />
      </div>
    </>
  );
}

export function TableRowSkeleton() {
  return (
    <tr className={styles.row}>
      {/* User Name and Image */}
      <td className={styles.titleCell}>
        <div className={styles.tableUser}>
          <div className={styles.tableAvatar}></div>
          <div className={styles.textPlaceholder}></div>
        </div>
      </td>
      {/* Email */}
      <td className={styles.cell}>
        <div className={styles.wideTextPlaceholder}></div>
      </td>
      {/* Amount */}
      <td className={styles.cell}>
        <div className={styles.shortTextPlaceholder}></div>
      </td>
      {/* Date */}
      <td className={styles.cell}>
        <div className={styles.shortTextPlaceholder}></div>
      </td>
      {/* Status */}
      <td className={styles.cell}>
        <div className={styles.shortTextPlaceholder}></div>
      </td>
      {/* Actions */}
      <td className={styles.actionsCell}>
        <div className={styles.tableActions}>
          <div className={styles.actionButton}></div>
          <div className={styles.actionButton}></div>
        </div>
      </td>
    </tr>
  );
}

export function TransactionsMobileSkeleton() {
  return (
    <div className={styles.mobileCard}>
      <div className={styles.mobileHeader}>
        <div className={styles.userInfo}>
          <div className={styles.mobileAvatar}></div>
          <div className={styles.shortTextPlaceholder}></div>
        </div>
        <div className={styles.shortTextPlaceholder}></div>
      </div>
      <div className={styles.mobileDetails}>
        <div>
          <div className={styles.shortTextPlaceholder}></div>
          <div className={styles.secondaryTextPlaceholder}></div>
        </div>
        <div className={styles.actions}>
          <div className={styles.mobileActionButton}></div>
          <div className={styles.mobileActionButton}></div>
        </div>
      </div>
    </div>
  );
}

export function MoviesMobileSkeleton() {
  return (
    <div className={styles.mobileCard}>
      <div className={styles.mobileHeader}>
        <div>
          <div className={styles.wideTextPlaceholder}></div>
          <div className={styles.mobileDirector}></div>
        </div>
        <div className={styles.shortTextPlaceholder}></div>
      </div>
      <div className={styles.mobileDetails}>
        <div>
          <div className={styles.mobileMetadata}></div>
          <div className={styles.mobilePrices}></div>
        </div>
        <div className={styles.actions}>
          <div className={styles.mobileActionButton}></div>
          <div className={styles.mobileActionButton}></div>
        </div>
      </div>
    </div>
  );
}

export function MovieRowSkeleton() {
  return (
    <tr className={styles.row}>
      {/* Title */}
      <td className={styles.titleCell}>
        <div className={styles.movieTitle}></div>
        <div className={styles.movieMetadata}></div>
      </td>
      {/* Director */}
      <td className={styles.cell}>
        <div className={styles.textPlaceholder}></div>
      </td>
      {/* Genre */}
      <td className={styles.cell}>
        <div className={styles.genre}></div>
      </td>
      {/* Year */}
      <td className={styles.cell}>
        <div className={styles.shortTextPlaceholder}></div>
      </td>
      {/* Prices */}
      <td className={styles.cell}>
        <div className={styles.shortTextPlaceholder}></div>
        <div className={styles.rentalPrice}></div>
      </td>
      {/* Status */}
      <td className={styles.cell}>
        <div className={styles.shortTextPlaceholder}></div>
      </td>
      {/* Actions */}
      <td className={styles.actionsCell}>
        <div className={styles.tableActions}>
          <div className={styles.actionButton}></div>
          <div className={styles.actionButton}></div>
        </div>
      </td>
    </tr>
  );
}

export function MoviesTableSkeleton() {
  return (
    <div className={styles.root}>
      <div className={styles.container}>
        <div className={styles.surface}>
          <div className={styles.mobileList}>
            <MoviesMobileSkeleton />
            <MoviesMobileSkeleton />
            <MoviesMobileSkeleton />
            <MoviesMobileSkeleton />
            <MoviesMobileSkeleton />
            <MoviesMobileSkeleton />
          </div>
          <table className={styles.table}>
            <thead className={styles.tableHead}>
              <tr>
                <th scope="col" className={styles.titleHeader}>
                  Title
                </th>
                <th scope="col" className={styles.header}>
                  Director
                </th>
                <th scope="col" className={styles.header}>
                  Genre
                </th>
                <th scope="col" className={styles.header}>
                  Year
                </th>
                <th scope="col" className={styles.header}>
                  Prices
                </th>
                <th scope="col" className={styles.header}>
                  Status
                </th>
                <th
                  scope="col"
                  className={styles.actionsHeader}
                >
                  <span className={styles.srOnly}>Edit</span>
                </th>
              </tr>
            </thead>
            <tbody className={styles.tableBody}>
              <MovieRowSkeleton />
              <MovieRowSkeleton />
              <MovieRowSkeleton />
              <MovieRowSkeleton />
              <MovieRowSkeleton />
              <MovieRowSkeleton />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function TransactionsTableSkeleton() {
  return (
    <div className={styles.root}>
      <div className={styles.container}>
        <div className={styles.surface}>
          <div className={styles.mobileList}>
            <TransactionsMobileSkeleton />
            <TransactionsMobileSkeleton />
            <TransactionsMobileSkeleton />
            <TransactionsMobileSkeleton />
            <TransactionsMobileSkeleton />
            <TransactionsMobileSkeleton />
          </div>
          <table className={styles.table}>
            <thead className={styles.tableHead}>
              <tr>
                <th scope="col" className={styles.titleHeader}>
                  User
                </th>
                <th scope="col" className={styles.header}>
                  Email
                </th>
                <th scope="col" className={styles.header}>
                  Amount
                </th>
                <th scope="col" className={styles.header}>
                  Date
                </th>
                <th scope="col" className={styles.header}>
                  Status
                </th>
                <th
                  scope="col"
                  className={styles.actionsHeader}
                >
                  <span className={styles.srOnly}>Edit</span>
                </th>
              </tr>
            </thead>
            <tbody className={styles.tableBody}>
              <TableRowSkeleton />
              <TableRowSkeleton />
              <TableRowSkeleton />
              <TableRowSkeleton />
              <TableRowSkeleton />
              <TableRowSkeleton />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

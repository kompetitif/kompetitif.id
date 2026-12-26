import {useState} from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

type SheetType =
  | 'summary'
  | 'detail'
  | 'reg'
  | 'poin'
  | 'comm'
  | 'official6'
  | 'mirror5'
  | 'osn7';

type Cell = string | number | null;

export type Sheet = {
  id: string;
  label: string;
  color: string;
  stype: SheetType;
  headers: string[];
  rows: Cell[][];
};

const LEAGUE_FLAG_COLUMN: Partial<Record<SheetType, number>> = {
  mirror5: 2,
  official6: 3,
  osn7: 4,
};

function isCentered(stype: SheetType, col: number): boolean {
  switch (stype) {
    case 'poin':
      return true;
    case 'summary':
    case 'detail':
      return col === 0 || col >= 2;
    case 'mirror5':
      return col >= 1;
    case 'official6':
    case 'osn7':
      return col >= 2;
    default:
      return false;
  }
}

function isTotal(sheet: Sheet, col: number): boolean {
  return (
    (sheet.stype === 'summary' || sheet.stype === 'detail') &&
    col === sheet.headers.length - 1
  );
}

export default function LeagueStandings({sheets}: {sheets: Sheet[]}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [leagueOnly, setLeagueOnly] = useState(false);

  const sheet = sheets[activeIndex];
  const flagColumn = LEAGUE_FLAG_COLUMN[sheet.stype];
  const isContest = flagColumn !== undefined;
  const rows =
    isContest && leagueOnly
      ? sheet.rows.filter((row) => row[flagColumn] === 1)
      : sheet.rows;

  return (
    <div className={styles.root}>
      <div className={styles.tabs} role="tablist">
        {sheets.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={i === activeIndex}
            className={clsx(
              'button button--sm button--primary',
              i !== activeIndex && 'button--outline',
            )}
            onClick={() => setActiveIndex(i)}>
            <span className={styles.dot} style={{background: s.color}} />
            {s.label}
          </button>
        ))}
      </div>
      <div className={styles.info}>
        <strong>{sheet.label}</strong>
        {isContest && (
          <label className={styles.filter}>
            <input
              type="checkbox"
              checked={leagueOnly}
              onChange={(e) => setLeagueOnly(e.target.checked)}
            />
            Tampilkan Peserta Liga saja
          </label>
        )}
      </div>
      <div className={styles.tableWrapper} role="tabpanel">
        <table
          className={clsx(
            styles.table,
            sheet.stype === 'comm' && styles.wrapHeaders,
          )}>
          <thead>
            <tr>
              {sheet.headers.map((header, col) => (
                <th
                  key={col}
                  className={clsx(
                    isCentered(sheet.stype, col) && styles.center,
                  )}>
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr
                key={r}
                className={clsx(
                  isContest && row[flagColumn] === 1 && styles.leagueRow,
                )}>
                {row.map((value, col) => {
                  if (col === flagColumn) {
                    const checked = value === 1;
                    return (
                      <td key={col} className={styles.center}>
                        <span
                          className={clsx(
                            styles.check,
                            checked && styles.checked,
                          )}
                          aria-label={checked ? 'Ya' : 'Tidak'}>
                          {checked ? '✓' : ''}
                        </span>
                      </td>
                    );
                  }
                  return (
                    <td
                      key={col}
                      className={clsx(
                        isCentered(sheet.stype, col) && styles.center,
                        isTotal(sheet, col) &&
                          Number(value) > 0 &&
                          styles.total,
                      )}>
                      {value ?? ''}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

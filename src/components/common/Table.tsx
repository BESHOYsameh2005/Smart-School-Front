
import type { ReactNode } from "react";
import "./Table.css";

export interface TableColumn {
  key: string;
  label: string;
}

interface TableProps {
  columns: TableColumn[];
  data: Record<string, ReactNode>[];
  emptyMessage?: string;
  loading?: boolean;
  striped?: boolean;
  hoverable?: boolean;
  compact?: boolean;
  rowKey?: string;
}

function Table({
  columns,
  data,
  emptyMessage = "No data available",
  loading = false,
  striped = false,
  hoverable = true,
  compact = false,
  rowKey,
}: TableProps) {
  const tableClasses = [
    "custom-table",
    striped ? "striped" : "",
    hoverable ? "hoverable" : "",
    compact ? "compact" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="table-container">
      <table className={tableClasses}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan={columns.length} className="empty-message">
                Loading...
              </td>
            </tr>
          ) : data.length > 0 ? (
            data.map((row, index) => (
              <tr key={rowKey && row[rowKey] != null
                ? String(row[rowKey])
                : index}>
                {columns.map((column) => (
                  <td key={column.key}>
                    {row[column.key] ?? "-"}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="empty-message">
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Table;

import React, { useState, useEffect } from 'react';
import { getTableData } from '../../services/queryService';
import formatValue from '../../utils/formatDate';
import './SampleDataViewer.scss';

function SampleDataViewer({ tables }) {
  const [activeTable, setActiveTable] = useState(tables[0]);
  const [tableData, setTableData]     = useState(null);
  const [loading, setLoading]         = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await getTableData(activeTable);
        setTableData(data);
      } catch (err) {
        console.error('Error fetching table data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [activeTable]);

  return (
    <div className="sample-data">
      <h3 className="sample-data__title">Sample Data</h3>

      <div className="sample-data__tabs">
        {tables.map((table) => (
          <button
            key={table}
            className={`sample-data__tab ${activeTable === table ? 'sample-data__tab--active' : ''}`}
            onClick={() => setActiveTable(table)}
          >
            {table}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="sample-data__loading">Loading...</p>
      ) : tableData && (
        <div className="sample-data__table-wrapper">
          <table className="sample-data__table">
            <thead>
              <tr>
                {tableData.fields.map((field) => (
                  <th key={field}>{field}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableData.rows.map((row, i) => (
                <tr key={i}>
                  {tableData.fields.map((field) => (
                    <td key={field}>{String(formatValue(row[field]))}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default SampleDataViewer;
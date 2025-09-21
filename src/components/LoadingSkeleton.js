const LoadingSkeleton = () => {
  return (
    <div className="table-container">
      <div className="table-header">
        <div className="skeleton" style={{ height: '40px', width: '300px' }}></div>
        <div style={{ display: 'flex', gap: '15px' }}>
          <div className="skeleton" style={{ height: '40px', width: '150px' }}></div>
          <div className="skeleton" style={{ height: '40px', width: '150px' }}></div>
        </div>
      </div>
      
      <table className="books-table">
        <thead>
          <tr>
            {[...Array(6)].map((_, i) => (
              <th key={i}>
                <div className="skeleton" style={{ height: '20px' }}></div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[...Array(5)].map((_, i) => (
            <tr key={i}>
              {[...Array(6)].map((_, j) => (
                <td key={j}>
                  <div className="skeleton skeleton-row"></div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LoadingSkeleton;
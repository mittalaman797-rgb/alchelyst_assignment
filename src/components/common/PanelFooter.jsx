const PanelFooter = ({ info, totalRows, page, setPage }) => {
  const pageCount = Math.ceil(totalRows / 5);

  return (
    <div className="ac-panel-foot">
      <span>{info}</span>

      {pageCount > 1 && (
        <div>
          <button onClick={() => setPage(1)}>«</button>
          <button onClick={() => setPage(page - 1)}>‹</button>

          {Array.from({ length: pageCount }, (_, i) => i + 1).map(p => (
            <button key={p} onClick={() => setPage(p)}>{p}</button>
          ))}

          <button onClick={() => setPage(page + 1)}>›</button>
          <button onClick={() => setPage(pageCount)}>»</button>
        </div>
      )}
    </div>
  );
};

export default PanelFooter;
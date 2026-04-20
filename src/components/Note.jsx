function Note({ id, title, content, date, onDelete, onSelect }) {
  function handleDelete(e) {
    e.stopPropagation();
    onDelete(id);
  }

  function handleSelect() {
    onSelect(id);
  }


  return (
    <div className="note" onClick={handleSelect}>
      <h2>{title}</h2>
      <p className="contentish">{content}</p>
      <p className="note-date">{new Date(date).toLocaleString()}</p>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}
export default Note;
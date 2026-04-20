import React, { useState } from 'react'
function CreateArea(props) {
    const[title,setTitle]=useState("");
    const[content,setContent]=useState("");
  return (
    <div><form onSubmit={(e)=> {
      e.preventDefault();
      props.addNote({ title, content });
      props.setIsOpen(false);
      setTitle("");
      setContent("");
    }}>
      <label htmlFor="title">Title</label>
      <input placeholder="Title" type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <label htmlFor="content">Content</label>
      <textarea placeholder="Take a note..." id="content" value={content} onChange={(e) => setContent(e.target.value)} />
      <button>
        Add
      </button>
    </form></div>

  )
}
export default CreateArea;
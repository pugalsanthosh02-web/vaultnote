
import { useState } from "react";

type Note = { id: number; text: string };

function App() {
  const [notes, setNotes] = useState<Note[]>(() =>
    JSON.parse(localStorage.getItem("notes") || "[]")
  );
  const [text, setText] = useState("");

  const save = (list: Note[]) => {
    setNotes(list);
    localStorage.setItem("notes", JSON.stringify(list));
  };

  const add = () => {
    if (!text.trim()) return;
    save([{ id: Date.now(), text }, ...notes]);
    setText("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>VaultNote</h1>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Note எழுதுங்க..."
      />
      <br />
      <button onClick={add}>Add</button>
      {notes.map((n) => (
        <p key={n.id}>
          {n.text}{" "}
          <button onClick={() => save(notes.filter((x) => x.id !== n.id))}>
            ✕
          </button>
        </p>
      ))}
    </div>
  );
}

export default App;
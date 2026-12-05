
import { useEffect, useState } from "react";
import { BookOpen, FileText, Clapperboard, ListChecks, Plus, Download } from "lucide-react";

type Scene = {
  id: number;
  title: string;
  narration: string;
  visual: string;
};

export default function App() {
  const [tab, setTab] = useState("overview");
  const [title, setTitle] = useState("Proyek Video Baru");
  const [topic, setTopic] = useState("");
  const [idea, setIdea] = useState("");
  const [script, setScript] = useState("");
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [tasks, setTasks] = useState([
    "Riset fakta dan sumber",
    "Finalisasi naskah",
    "Produksi visual",
    "Rekam voice-over",
    "Editing dan publikasi"
  ]);

  useEffect(() => {
    const saved = localStorage.getItem("plotnesia-project");
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setTitle(data.title || "Proyek Video Baru");
        setTopic(data.topic || "");
        setIdea(data.idea || "");
        setScript(data.script || "");
        setScenes(data.scenes || []);
        setTasks(data.tasks || []);
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("plotnesia-project", JSON.stringify({
      title, topic, idea, script, scenes, tasks
    }));
  }, [title, topic, idea, script, scenes, tasks]);

  const addScene = () => {
    setScenes(old => [...old, {
      id: Date.now(),
      title: `Scene ${old.length + 1}`,
      narration: "",
      visual: ""
    }]);
  };

  const exportProject = () => {
    const data = { title, topic, idea, script, scenes, tasks };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "plotnesia-project.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const nav = [
    ["overview", "Ringkasan", BookOpen],
    ["script", "Naskah", FileText],
    ["storyboard", "Storyboard", Clapperboard],
    ["production", "Produksi", ListChecks]
  ] as const;

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>Plotnesia</h2>
        <small>CREATOR STUDIO</small>
        <nav>
          {nav.map(([id, label, Icon]) => (
            <button
              key={id}
              className={tab === id ? "active" : ""}
              onClick={() => setTab(id)}
            >
              <Icon size={18} /> {label}
            </button>
          ))}
        </nav>
        <p className="side-note">Workspace kreator video edukasi</p>
      </aside>

      <main className="main">
        <header>
          <div>
            <small>CREATOR WORKSPACE</small>
            <h1>{nav.find(item => item[0] === tab)?.[1]}</h1>
          </div>
          <button onClick={exportProject}>
            <Download size={16} /> Export JSON
          </button>
        </header>

        {tab === "overview" && (
          <section className="panel">
            <h2>Pengaturan proyek</h2>
            <label>Nama proyek</label>
            <input value={title} onChange={e => setTitle(e.target.value)} />
            <label>Topik video</label>
            <input
              placeholder="Contoh: Kenapa Korea terbelah?"
              value={topic}
              onChange={e => setTopic(e.target.value)}
            />
            <label>Ide utama</label>
            <textarea
              rows={6}
              placeholder="Tuliskan konsep dan ide video..."
              value={idea}
              onChange={e => setIdea(e.target.value)}
            />
            <div className="stats">
              <div><b>{scenes.length}</b><span>Scenes</span></div>
              <div><b>{tasks.length}</b><span>Tugas produksi</span></div>
            </div>
          </section>
        )}

        {tab === "script" && (
          <section className="panel">
            <h2>Editor naskah</h2>
            <p>Tulis hook, isi utama, dan penutup video.</p>
            <textarea
              className="large"
              placeholder="Mulai tulis naskah video di sini..."
              value={script}
              onChange={e => setScript(e.target.value)}
            />
          </section>
        )}

        {tab === "storyboard" && (
          <section>
            <div className="section-head">
              <h2>Storyboard</h2>
              <button onClick={addScene}><Plus size={16}/> Tambah scene</button>
            </div>
            {scenes.map((scene, index) => (
              <article className="panel scene" key={scene.id}>
                <h3>SCENE {index + 1}</h3>
                <label>Judul scene</label>
                <input
                  value={scene.title}
                  onChange={e => setScenes(old => old.map(s =>
                    s.id === scene.id ? {...s, title: e.target.value} : s
                  ))}
                />
                <label>Narasi</label>
                <textarea
                  value={scene.narration}
                  onChange={e => setScenes(old => old.map(s =>
                    s.id === scene.id ? {...s, narration: e.target.value} : s
                  ))}
                />
                <label>Arahan visual</label>
                <textarea
                  value={scene.visual}
                  onChange={e => setScenes(old => old.map(s =>
                    s.id === scene.id ? {...s, visual: e.target.value} : s
                  ))}
                />
                <button className="danger" onClick={() =>
                  setScenes(old => old.filter(s => s.id !== scene.id))
                }>Hapus scene</button>
              </article>
            ))}
            {scenes.length === 0 && <p>Belum ada scene. Tambahkan scene pertama.</p>}
          </section>
        )}

        {tab === "production" && (
          <section className="panel">
            <h2>Checklist produksi</h2>
            {tasks.map((task, i) => (
              <label className="task" key={i}>
                <input type="checkbox" />
                {task}
                <button onClick={() => setTasks(old => old.filter((_, j) => j !== i))}>×</button>
              </label>
            ))}
            <button onClick={() => {
              const task = prompt("Nama tugas baru?");
              if (task?.trim()) setTasks(old => [...old, task.trim()]);
            }}><Plus size={16}/> Tambah tugas</button>
          </section>
        )}

        <footer>Plotnesia Studio · Open Source MVP</footer>
      </main>
    </div>
  );
}

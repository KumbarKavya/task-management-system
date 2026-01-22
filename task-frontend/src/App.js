import React, { useState, useEffect, useRef } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); // Bonus: Search state
  const [loading, setLoading] = useState(true);
  const canvasRef = useRef(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/tasks/")
      .then((res) => res.json())
      .then((data) => {
        setTasks(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  // Bonus: Filter tasks based on Search Term
  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Task 5: Drawing the Dependency Graph
  useEffect(() => {
    if (!loading && filteredTasks.length > 0 && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      filteredTasks.forEach((task, i) => {
        const x = 60 + (i * 150);
        const y = 80;

        ctx.beginPath();
        ctx.arc(x, y, 20, 0, Math.PI * 2);
        ctx.fillStyle = task.status === 'Completed' ? '#22c55e' : '#94a3b8'; 
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = 'black';
        ctx.font = 'bold 12px Arial';
        ctx.fillText(task.title, x - 30, y + 40);

        if (i < filteredTasks.length - 1) {
          ctx.beginPath();
          ctx.moveTo(x + 20, y);
          ctx.lineTo(x + 130, y);
          ctx.stroke();
        }
      });
    }
  }, [filteredTasks, loading]);

  // Bonus: Export Graph as PNG
  const exportPNG = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = 'task-graph.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  if (loading) return <div style={{ padding: '50px', textAlign: 'center' }}><h2>Loading...</h2></div>;

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Task Management Dashboard</h1>
      
      {/* Bonus: Search Bar */}
      <div style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="Search tasks by title or status..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <button onClick={exportPNG} style={{ marginLeft: '10px', padding: '10px', cursor: 'pointer', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '5px' }}>
          Download Graph (PNG)
        </button>
      </div>

      <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '10px', marginBottom: '20px', backgroundColor: '#f9f9f9' }}>
        <h2>Dependency Graph (Canvas)</h2>
        <canvas ref={canvasRef} width="800" height="200" style={{ width: '100%' }} />
      </div>

      <div>
        <h2>Tasks List ({filteredTasks.length})</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
          {filteredTasks.map(task => (
            <div key={task.id} style={{ 
              border: `2px solid ${task.status === 'Completed' ? '#22c55e' : '#94a3b8'}`,
              borderRadius: '8px', padding: '15px'
            }}>
              <h3>{task.title}</h3>
              <p>● {task.status}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
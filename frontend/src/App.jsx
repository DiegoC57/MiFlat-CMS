import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [noticias, setNoticias] = useState([]);

  // useEffect
  useEffect(() => {
    axios.get('http://localhost:5000/api/noticias')
      .then(response => {
        setNoticias(response.data);
      })
      .catch(error => console.error("Error conectando al backend:", error));
  }, []);
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Noticias UMSS</h1>
      <hr />
      {noticias.map(n => (
        <div key={n.id} style={{ border: '1px solid #ccc', margin: '10px 0', padding: '10px' }}>
          <h2>{n.titulo}</h2>
          <p>{n.contenido}</p>
        </div>
      ))}
    </div>
  )
}

export default App
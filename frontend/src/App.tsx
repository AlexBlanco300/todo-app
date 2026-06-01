import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Cargando...");

  useEffect(() => {
    fetch("http://localhost:3000/api/hello")
      .then((response) => response.json())
      .then((data) => {
        setMessage(data.message);
      })
      .catch(() => {
        setMessage("Error al conectar con el backend");
      });
  }, []);

  return (
    <div>
      <h1>Todo App</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;
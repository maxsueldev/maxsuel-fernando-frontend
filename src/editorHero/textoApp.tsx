import { useTheme } from "./textoContext";
import { stack } from "./textoStack";

function App() {
  const { theme, toggleTheme } = useTheme();
  return (
    <main className="app">
      {stack.map((tech) => (
        <span key={tech.name}>
          {tech.name} - {tech.category}
        </span>
      ))}

      <button onClick={toggleTheme}>Alternar tema</button>
      <p>Tema atual: {theme}</p>
    </main>
  );
}

export default App;

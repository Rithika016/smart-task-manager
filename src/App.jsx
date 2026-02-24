import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Home from "./pages/Home"
import Tasks from "./pages/Tasks"
import Stats from "./pages/stats"

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <h1>Smart Task Manager</h1>

        <nav className="nav">
  <Link to="/">Home</Link>
  <Link to="/tasks">Tasks</Link>
  <Link to="/stats">Stats</Link>
</nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/stats" element={<Stats />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Profile from './pages/Profile';
import CreatePlayground from './pages/CreatePlayground';
import Playgrounds from './pages/Playgrounds';
import PlaygroundDetails from './pages/PlaygroundDetails';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
         <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
           <Route path="/profile" element={<Profile />} />
           <Route path="/create-playground" element={<CreatePlayground />} />
           <Route path="/playgrounds" element={<Playgrounds />} />
           <Route path="/playgrounds/:id" element={<PlaygroundDetails />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
import {Route, BrowserRouter, Routes} from 'react-router';
import Layout from './components/Layout';
import Home from './views/Home';
import Login from './views/login';
import Logout from './views/logout';
import Upload from './views/Upload';
import {UserProvider} from './contexts/UserContext';
import ProtectedRoute from './components/ProtectedRoute';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/profile" element={
            <protectedRoute>
              <Profile />
            </protectedRoute>
          } />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
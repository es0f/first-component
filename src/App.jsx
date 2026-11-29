import {Route, BrowserRouter, Routes} from 'react-router';
import Layout from './components/Layout';
import Home from './views/Home';
import Login from './views/login';
import Logout from './views/logout';
import Upload from './views/Upload';
import ProtectedRoute from './components/ProtectedRoute';
import Profile from './views/Profile';
import {UserProvider} from './contexts/UserContext';

const App = () => {
  return (
    <BrowserRouter>
      <UserProvider>
        <Routes>
          <Route element={<Layout />}>
           <Route path="/" element={<Home />} />
           <Route path="/login" element={<Login />} />
           <Route path="/logout" element={<Logout />} />
           <Route path="/upload" element={<Upload />} />
            <Route path="/profile" element={
              <ProtectedRoute>
               <Profile />
              </ProtectedRoute>
           } />
          </Route>
        </Routes>
      </UserProvider>
    </BrowserRouter>
  );
};

export default App;
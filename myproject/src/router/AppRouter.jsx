import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Login } from '../components/login/Login';
import Dashboard from '../components/dashboard/Dashboard';
import {Signup} from '../components/signup/Signup';
import { Profilepage } from '../components/profilepage/Profilepage';
import {Homescreen} from '../components/homescreen/Homescreen'

export const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/profilepage" element={<Profilepage/>}/>
      <Route path="/homescreen" element={<Homescreen/>}/>
    </Routes>
  </BrowserRouter>
);

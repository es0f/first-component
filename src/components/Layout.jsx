import { Link, Outlet } from 'react-router';
import {useEffect} from 'react';
import {useUserContext} from '../hooks/contextHooks';

const Layout = () => {
    const {user, handleAutoLogin} = useUserContext();
    useEffect(() => {
        handleAutoLogin();
    }, []);
  return (
    <div>
        <nav>
        <ul className="flex justify-end bg-[#333333] list-none m-0 p-0">
          <li>
           <Link
             to="/"
             className="block text-white text-center p-4 no-underline hover:bg-[#111111]"
           >
             Home
           </Link>
          </li>
         <li>
           <Link
             to="/upload"
             className="block text-white text-center p-4 no-underline hover:bg-[#111111]"
           >
             Upload
            </Link>
          </li>
          {user ? (
           <>
             <li>
               <Link
                 to="/profile"
                 className="block text-white text-center p-4 no-underline hover:bg-[#111111]"
               >
                 Profile
               </Link>
             </li>
             <li>
               <Link
                 to="/logout"
                 className="block text-white text-center p-4 no-underline hover:bg-[#111111]"
               >
                 Logout
               </Link>
             </li>
           </>
          ) : (
            <li>
              <Link
                to="/login"
               className="block text-white text-center p-4 no-underline hover:bg-[#111111]"
               >
                 Login
               </Link>
             </li>
           )}
         </ul>
        </nav>

      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
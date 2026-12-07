import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#F4F9FD] px-4">
      <div className="text-center">
        <h1 className="text-9xl font-extrabold text-[#0072B6] font-display">404</h1>
        <h2 className="text-3xl font-display font-bold text-slate-900 mt-4 mb-2">Page Not Found</h2>
        <p className="text-slate-600 mb-8 max-w-md mx-auto">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link 
          to="/" 
          className="inline-flex items-center justify-center bg-[#0072B6] hover:bg-[#005691] text-white font-bold text-xs uppercase tracking-wider py-3.5 px-8 rounded-full transition shadow-sm"
        >
          <Home className="w-4 h-4 mr-2" />
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;

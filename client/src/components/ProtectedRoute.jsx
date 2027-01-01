import { Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-[#070B14] text-slate-400">
                <Loader2 className="w-7 h-7 animate-spin text-indigo-400" />
                <p className="text-sm">Verifying your workspace...</p>
            </div>
        );
    }

    return user ? children : <Navigate to="/login" replace />;
}
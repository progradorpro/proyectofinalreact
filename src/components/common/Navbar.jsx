import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, LogOut, Package, Users, LayoutDashboard, Store, ClipboardList } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { useCartStore } from '../../store/useCartStore';

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const { getCartCount } = useCartStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-dark-card/90 backdrop-blur-xl border-b border-dark-border/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link to={user?.role === 'admin' ? '/admin' : '/shop'} className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Store size={18} className="text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary-light to-accent bg-clip-text text-transparent">NexShop</span>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {!user ? (
              <>
                <Link to="/login" className="btn-secondary text-sm !py-2 !px-4">
                  Iniciar Sesión
                </Link>
                <Link to="/register" className="btn-primary text-sm !py-2 !px-4">
                  Registrarse
                </Link>
              </>
            ) : user.role === 'admin' ? (
              <>
                <Link to="/admin" className="text-text-secondary hover:text-primary-light px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors">
                  <LayoutDashboard size={16} /> Dashboard
                </Link>
                <Link to="/admin/orders" className="text-text-secondary hover:text-primary-light px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors">
                  <Package size={16} /> Pedidos
                </Link>
                <Link to="/admin/clients" className="text-text-secondary hover:text-primary-light px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors">
                  <Users size={16} /> Clientes
                </Link>
                <Link to="/admin/products" className="text-text-secondary hover:text-primary-light px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors">
                  Productos
                </Link>
                <Link to="/admin/create" className="text-text-secondary hover:text-primary-light px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors">
                  + Admin
                </Link>
                <div className="w-px h-6 bg-dark-border mx-1"></div>
                <button onClick={handleLogout} className="text-red-400 hover:text-red-300 px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors">
                  <LogOut size={16} /> Salir
                </button>
              </>
            ) : (
              <>
                <Link to="/shop" className="text-text-secondary hover:text-primary-light px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5">
                  <Store size={16} /> Productos
                </Link>
                <Link to="/orders" className="text-text-secondary hover:text-primary-light px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5">
                  <ClipboardList size={16} /> Mis Pedidos
                </Link>
                <Link to="/cart" className="text-text-secondary hover:text-primary-light px-3 py-2 rounded-lg text-sm font-medium relative transition-colors">
                  <ShoppingCart size={22} />
                  {getCartCount() > 0 && (
                    <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold text-white bg-gradient-to-r from-primary to-accent rounded-full shadow-lg shadow-primary/30">
                      {getCartCount()}
                    </span>
                  )}
                </Link>
                <div className="w-px h-6 bg-dark-border mx-1"></div>
                <button onClick={handleLogout} className="text-red-400 hover:text-red-300 px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors">
                  <LogOut size={16} /> Salir
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

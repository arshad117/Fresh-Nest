import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { ShoppingCartIcon, UserIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

const Header = () => {
  const { currentUser, logout, isBuyer, isSeller } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary">Fresh Nest</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/products" className="text-gray-700 hover:text-primary">Products</Link>
            <Link to="/categories" className="text-gray-700 hover:text-primary">Categories</Link>
            {isSeller && (
              <Link to="/seller/dashboard" className="text-gray-700 hover:text-primary">Seller Dashboard</Link>
            )}
            <Link to="/about" className="text-gray-700 hover:text-primary">About</Link>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:block flex-1 max-w-md mx-4">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full py-2 px-4 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                type="submit"
                className="absolute right-0 top-0 mt-2 mr-4 text-gray-500 hover:text-primary"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </form>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {isBuyer && (
              <Link to="/cart" className="relative text-gray-700 hover:text-primary">
                <ShoppingCartIcon className="h-6 w-6" />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Link>
            )}

            {currentUser ? (
              <div className="relative group hidden md:block">
                <button className="flex items-center space-x-1 text-gray-700 hover:text-primary">
                  <UserIcon className="h-6 w-6" />
                  <span>{currentUser.name.split(' ')[0]}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 hidden group-hover:block">
                  <div className="px-4 py-2 text-sm text-gray-700 border-b">
                    Signed in as <span className="font-medium">{currentUser.username}</span>
                  </div>
                  {isBuyer && (
                    <Link to="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      My Orders
                    </Link>
                  )}
                  {isSeller && (
                    <>
                      <Link to="/seller/products" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        My Products
                      </Link>
                      <Link to="/seller/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        Orders
                      </Link>
                    </>
                  )}
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Sign out
                  </button>
                </div>
              </div>
            ) : (
              <div className="hidden md:block">
                <Link to="/login" className="text-gray-700 hover:text-primary mr-4">
                  Sign in
                </Link>
                <Link to="/register" className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark">
                  Sign up
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              className="md:hidden text-gray-700 hover:text-primary"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search - shown below header on mobile */}
        <div className="mt-3 md:hidden">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full py-2 px-4 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              type="submit"
              className="absolute right-0 top-0 mt-2 mr-4 text-gray-500 hover:text-primary"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </form>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 py-2">
          <div className="container mx-auto px-4">
            <nav className="flex flex-col space-y-3">
              <Link to="/products" className="text-gray-700 hover:text-primary py-2" onClick={() => setIsMenuOpen(false)}>Products</Link>
              <Link to="/categories" className="text-gray-700 hover:text-primary py-2" onClick={() => setIsMenuOpen(false)}>Categories</Link>
              {isSeller && (
                <Link to="/seller/dashboard" className="text-gray-700 hover:text-primary py-2" onClick={() => setIsMenuOpen(false)}>Seller Dashboard</Link>
              )}
              <Link to="/about" className="text-gray-700 hover:text-primary py-2" onClick={() => setIsMenuOpen(false)}>About</Link>
              
              {currentUser ? (
                <>
                  <div className="border-t border-gray-200 pt-2 mt-2">
                    <p className="text-sm text-gray-500">Signed in as <span className="font-medium">{currentUser.username}</span></p>
                  </div>
                  {isBuyer && (
                    <Link to="/orders" className="text-gray-700 hover:text-primary py-2" onClick={() => setIsMenuOpen(false)}>My Orders</Link>
                  )}
                  {isSeller && (
                    <>
                      <Link to="/seller/products" className="text-gray-700 hover:text-primary py-2" onClick={() => setIsMenuOpen(false)}>My Products</Link>
                      <Link to="/seller/orders" className="text-gray-700 hover:text-primary py-2" onClick={() => setIsMenuOpen(false)}>Orders</Link>
                    </>
                  )}
                  <button
                    onClick={handleLogout}
                    className="text-left text-gray-700 hover:text-primary py-2"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <div className="border-t border-gray-200 pt-2 mt-2 flex flex-col space-y-2">
                  <Link to="/login" className="text-gray-700 hover:text-primary py-2" onClick={() => setIsMenuOpen(false)}>Sign in</Link>
                  <Link to="/register" className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark text-center" onClick={() => setIsMenuOpen(false)}>Sign up</Link>
                </div>
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
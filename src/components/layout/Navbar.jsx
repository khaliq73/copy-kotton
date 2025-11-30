import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, ChevronDown, Search, ShoppingBag, User } from 'lucide-react';
import MobileMenu from './MobileMenu';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'BUY 1, GET 1 FREE', path: '/category/buy-1-get-1-free' },
    { label: 'NEW IN', path: '/category/new-arrivals' },
    { label: 'BEST SELLERS', path: '/category/best-sellers' },
    {
      label: 'COLLECTIONS',
      path: '/collections',
      dropdown: [
        { label: 'TIMELESS', path: '/collection/timeless' },
        { label: 'LEGACY LANE', path: '/collection/legacy-lane' },
        { label: 'BEYOND THE STREETS', path: '/collection/beyond-the-streets' },
        { label: 'GAME CHANGER', path: '/collection/game-changer' },
      ],
    },
    {
      label: 'TOPS',
      path: '/category/tops',
      dropdown: [
        {
          label: 'HOODIES & SWEATSHIRTS',
          path: '/category/hoodies-sweatshirts',
          subDropdown: [
            { label: 'HOODIES', path: '/category/hoodies' },
            { label: 'SWEATSHIRTS', path: '/category/sweatshirts' },
          ],
        },
        { label: 'VARSITY JACKETS', path: '/category/varsity-jackets' },
        { label: 'CO-ORD SET', path: '/category/co-ord-set' },
        {
          label: 'T-SHIRTS',
          path: '/category/t-shirts',
          subDropdown: [
            { label: 'OVERSIZED T-SHIRTS', path: '/category/oversized-t-shirts' },
            { label: 'POLO T-SHIRTS', path: '/category/polo-t-shirts' },
            { label: 'BLANKS', path: '/category/blanks' },
          ],
        },
        { label: 'OVERSIZED SHIRTS', path: '/category/oversized-shirts' },
        { label: 'TANKS', path: '/category/tanks' },
      ],
    },
    { label: 'BOTTOMS', path: '/category/bottoms' },
    {
      label: 'KOTN BASICS',
      path: '/category/kotn-basics',
      dropdown: [
        { label: 'SHORTS', path: '/category/shorts' },
        { label: 'BOXER SHORTS', path: '/category/boxer-shorts' },
        { label: 'PAJAMAS', path: '/category/pajamas' },
      ],
    },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-[33px] left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-md' : 'bg-white'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <span className="text-xl md:text-2xl font-bold">Kotton Fruit</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-4 xl:gap-6">
              {menuItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.dropdown && setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    to={item.path}
                    className={`flex items-center gap-1 text-xs md:text-sm font-medium transition-colors uppercase ${
                      location.pathname === item.path
                        ? 'text-black'
                        : 'text-gray-700 hover:text-black'
                    }`}
                  >
                    {item.label}
                    {item.dropdown && <ChevronDown className="w-3 h-3 md:w-4 md:h-4" />}
                  </Link>

                  {/* Dropdown Menu */}
                  {item.dropdown && openDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg py-2 min-w-[220px] z-50"
                      onMouseEnter={() => setOpenDropdown(item.label)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      {item.dropdown.map((subItem) => (
                        <div key={subItem.path} className="relative group">
                          <Link
                            to={subItem.path}
                            className="flex items-center justify-between px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors"
                          >
                            {subItem.label}
                            {subItem.subDropdown && <ChevronDown className="w-4 h-4 rotate-[-90deg]" />}
                          </Link>
                          {subItem.subDropdown && (
                            <div className="absolute left-full top-0 ml-2 bg-white shadow-lg rounded-lg py-2 min-w-[200px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                              {subItem.subDropdown.map((subSubItem) => (
                                <Link
                                  key={subSubItem.path}
                                  to={subSubItem.path}
                                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors"
                                >
                                  {subSubItem.label}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>

            {/* Right Icons */}
            <div className="hidden lg:flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <User className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute top-0 right-0 w-4 h-4 bg-black text-white text-xs rounded-full flex items-center justify-center">
                  0
                </span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        menuItems={menuItems}
      />
    </>
  );
};

export default Navbar;

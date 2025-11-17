import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import '../assets/css/Header.css';

const Header = ({ page, title, backTo }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') || '';
  const [searchItem, setSearchItem] = useState(searchQuery);

  const handleSearch = (e) => {
    e.preventDefault();
    const newSearchParams = new URLSearchParams(searchParams);

    if (searchItem.trim()) {
      newSearchParams.set('q', searchItem.trim());
    } else {
      newSearchParams.delete('q');
    }

    setSearchParams(newSearchParams, { replace: true });
  };

  return (
    <div className={`header header--${page}`}>
      <div className="header-top">
        <Link to={backTo} className="header-button"></Link>
      </div>
      {title && <div className="header-title">{title}</div>}
      
      {page === 'news' && (
        <div className="header-search">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Поиск новостей..."
              value={searchItem}
              onChange={(e) => setSearchItem(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-btn">Найти</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Header;

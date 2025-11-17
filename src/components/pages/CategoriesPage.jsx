import { Link } from 'react-router-dom';
import Header from '../Header';
import '../../assets/css/CategoriesPage.css';
import allImg from '../../assets/images/all.png';
import footballImg from '../../assets/images/football.png';
import basketballImg from '../../assets/images/basketball.png';
import regbiImg from '../../assets/images/regbi.png';
import hokkeiImg from '../../assets/images/hokkei.png';
import cyberImg from '../../assets/images/cybersport.png';
import boxImg from '../../assets/images/box.png';
import fightImg from '../../assets/images/fight.png';

const CategoriesPage = () => {
  const categories = [
    { id: 1, name: 'Все новости', image: allImg, route: '/posts' },
    { id: 2, name: 'Футбол', image: footballImg, route: '/posts?category=Футбол' },
    { id: 3, name: 'Баскетбол', image: basketballImg, route: '/posts?category=Баскетбол' },
    { id: 4, name: 'Регби', image: regbiImg, route: '/posts?category=Регби' },
    { id: 5, name: 'Хоккей', image: hokkeiImg, route: '/posts?category=Хоккей' },
    { id: 6, name: 'Киберспорт', image: cyberImg, route: '/posts?category=Киберспорт' },
    { id: 7, name: 'Бокс', image: boxImg, route: '/posts?category=Бокс' },
    { id: 8, name: 'Mix Fight', image: fightImg, route: '/posts?category=Mix_Fight' }
  ];

  return (
    <>
      <Header page="categories" title="Категории" backTo="/" />
      <div className="categories-page">
        <div className="categories-grid">
          {categories.map(cat => (
            <Link 
              key={cat.id} 
              to={cat.route}
              className="category-button"
            >
              <img className="category-image" src={cat.image} alt={cat.name} />
              <div className="category-name">{cat.name}</div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default CategoriesPage;

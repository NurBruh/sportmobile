import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import NewsCard from '../NewsCard';
import Header from '../Header';
import Loading from '../Loading';
import '../../assets/css/CategoryPage.css';

const CategoryPage = () => {
  const { name } = useParams();
  const [newsItems, setNewsItems] = useState([]);
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategoryNews = async () => {
      try {
        const response = await axios.get('https://7202d7a74d3daeb4.mokky.dev/mobile');
        setNewsItems(response.data);
      } catch (error) {
        console.error('Error 404:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryNews();
  }, [name]);

  if (isLoading) {
    return (
      <>
        <Header page="category" backTo="/categories" />
        <Loading />
      </>
    );
  }

  return (
    <>
      <Header page="category" backTo="/categories" />
      <div className="category-page">
        <Link to="/categories" className="back-button">
          <span>Назад</span>
        </Link>
        <div className="category-header">{name}</div>
        <div className="news-content">
          {newsItems.map(item => (
            <Link to={`/post/${item.id}`} key={item.id}>
              <NewsCard item={item} />
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default CategoryPage;

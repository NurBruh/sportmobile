import { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import NewsCard from '../NewsCard';
import Header from '../Header';
import Loading from '../Loading';
import '../../assets/css/NewsPage.css';

const NewsPage = () => {
  const [searchParams] = useSearchParams();
  const [newsItems, setNewsItems] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const categoryFilter = searchParams.get('category');
  const searchFilter = searchParams.get('q');

  useEffect(() => {
    let api = 'https://7202d7a74d3daeb4.mokky.dev/mobile';

    if (categoryFilter) {
      api = `${api}?category=${categoryFilter}`;
    }

    setLoading(true);
    setError(false);
    setNewsItems([]);

    const ListNews = async () => {
      try {
        const response = await axios.get(api);
        setNewsItems(response.data);
      } catch (error) {
        console.error('Error 404:', error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    ListNews();
  }, [categoryFilter]);

  const processedNews = useMemo(() => {
    const uniqueNews = new Set();
    let currentNews = newsItems.filter(news => {
      if (!uniqueNews.has(news.id)) {
        uniqueNews.add(news.id);
        return true;
      }
      return false;
    });

    if (searchFilter) {
      const lowercase = searchFilter.toLowerCase().trim();
      if (lowercase.length === 0) return currentNews;

      currentNews = currentNews.filter(news => {
        const title = news.title?.toLowerCase().includes(lowercase);
        const content = news.content?.toLowerCase().includes(lowercase);
        const category = news.category?.toLowerCase().includes(lowercase);
        return title || content || category;
      });
    }

    return currentNews;
  }, [newsItems, searchFilter]);

  if (isLoading) {
    return (
      <>
        <Header page="news" title="Все новости" backTo="/categories" />
        <Loading />
      </>
    );
  }

  if (error) {
    return (
      <>
        <Header page="news" title="Все новости" backTo="/categories" />
        <div className="error-state">
          Ошибка при загрузке данных. Попробуйте обновить страницу.
        </div>
      </>
    );
  }

  return (
    <>
      <Header page="news" title="Все новости" backTo="/categories" />
      <div className="news-page">
        <div className="news-content">
          {processedNews.length > 0 ? (
            processedNews.map(item => (
              <Link to={`/post/${item.id}`} key={item.id}>
                <NewsCard item={item} />
              </Link>
            ))
          ) : (
            <div className="no-news-found">По вашему запросу не найдено.</div>
          )}
        </div>
      </div>
    </>
  );
};

export default NewsPage;
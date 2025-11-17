import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import NewsCard from '../NewsCard';
import Header from '../Header';
import Loading from '../Loading';
import '../../assets/css/PostsPage.css';

const PostsPage = () => {
  const location = useLocation();
  const [posts, setPosts] = useState([]);
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const searchParams = new URLSearchParams(location.search);
        const categoryFilter = searchParams.get('category');
        
        setLoading(true);
        setPosts([]);
        
        const api = 'https://7202d7a74d3daeb4.mokky.dev/mobile';
        const { data } = await axios.get(api);
        
        if (categoryFilter) {
          const filteredPosts = data.filter((post) => 
            post.category.toLowerCase().includes(categoryFilter.toLowerCase())
          );
          setPosts(filteredPosts);
        } else {
          setPosts(data);
        }
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadPosts();
  }, [location.search]);

  const searchParams = new URLSearchParams(location.search);
  const categoryFilter = searchParams.get('category');
  const pageTitle = categoryFilter ? `Посты: ${categoryFilter}` : 'Все посты';

  if (isLoading) {
    return (
      <>
        <Header page="posts" title={pageTitle} backTo="/categories" />
        <Loading />
      </>
    );
  }

  return (
    <>
      <Header page="posts" title={pageTitle} backTo="/categories" />
      <div className="posts-page">
        <div className="posts-content">
          {posts.length > 0 ? (
            posts.map(post => (
              <Link to={`/post/${post.id}`} key={post.id}>
                <NewsCard item={post} />
              </Link>
            ))
          ) : (
            <p className="no-posts">Нет постов в этой категории</p>
          )}
        </div>
      </div>
    </>
  );
};

export default PostsPage;

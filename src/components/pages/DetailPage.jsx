import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../Header';
import Loading from '../Loading';
import '../../assets/css/DetailPage.css';

const DetailPage = () => {
  const { id } = useParams();
  const [newsItem, setNewsItem] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const [comments, setComments] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    const fetchNewsItem = async () => {
      try {
        const response = await axios.get(`https://7202d7a74d3daeb4.mokky.dev/mobile/${id}`);
        setNewsItem(response.data);
      } catch (error) {
        console.error('Error 404:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNewsItem();
    loadComments();
  }, [id]);

  const loadComments = async () => {
    try {
      const response = await axios.get('https://7202d7a74d3daeb4.mokky.dev/comment');
      const newsComments = response.data.filter((comment) => String(comment.postId) === String(id));
      setComments(newsComments);
    } catch (error) {
      console.error('Ошибка загрузки комментариев:', error);
    }
  };

  const SubmitComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) {
      setSubmitMessage("Комментарий не может быть пустым");
      return;
    }
    setIsSubmitting(true);
    setSubmitMessage("Отправка комментария...");

    try {
      const commentUrl = 'https://7202d7a74d3daeb4.mokky.dev/comment';
      const commentData = {
        postId: id,
        text: commentText,
        createdAt: new Date().toISOString()
      };

      const response = await axios.post(commentUrl, commentData);

      if (response.status === 201 || response.status === 200) {
        setSubmitMessage('Успешно отправлено!');
        setCommentText('');
        loadComments();
      } else {
        setSubmitMessage('Ошибка при отправке комментария!');
      }
    } catch (error) {
      console.error(error);
      setSubmitMessage('Ошибка при отправке комментария!');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitMessage(''), 5000);
    }
  };

  if (isLoading) {
    return (
      <>
        <Header page="detail" title="Загрузка..." backTo="/" />
        <Loading />
      </>
    );
  }

  if (!newsItem) {
    return (
      <>
        <Header page="detail" title="Новость не найдена" backTo="/" />
        <div className="detail-page">
          <div className="detail-content">
            <h1>Новость не найдена</h1>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header page="detail" title={newsItem.category || "Новость"} backTo="/" />
      <div className="detail-page">
        <Link to="/" className="back-button">
        
          <span className="back-button-text">Назад</span>
          
        </Link>
        <div className="detail-content">
          <h1 className="detail-title">{newsItem.title}</h1>
          <div className="detail-date">{newsItem.date}</div>
          <div className="detail-text">{newsItem.content}</div>
          {newsItem.image && (
            <img src={newsItem.image} alt={newsItem.title} className="detail-image" />
          )}
          {newsItem.source && (
            <div className="detail-source">
              Источник: <span className="detail-source-link">{newsItem.source}</span>
            </div>
          )}
          <div className="detail-tag">{newsItem.category}</div>
        </div>

        <div className="comments-section">
          <h2>Комментарии</h2>
          
          <form onSubmit={SubmitComment} className="comment-form">
            <label htmlFor="comment">Введите комментарий</label>
            <input 
              type="text" 
              id="comment" 
              value={commentText} 
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Ваш комментарий..."
            />
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Отправка...' : 'Отправить'}
            </button>
          </form>
          
          {submitMessage && <p className="submit-message">{submitMessage}</p>}

          <div className="comments-list">
            {comments.length > 0 ? (
              comments.map((comment) => (
                <div key={comment.id} className="comment-item">
                  <p className="comment-text">{comment.text}</p>
                  <p className="comment-date">
                    {new Date(comment.createdAt).toLocaleString('ru-RU')}
                  </p>
                </div>
              ))
            ) : (
              <p className="no-comments">Пусто</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default DetailPage;

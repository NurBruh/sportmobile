import '../assets/css/NewsCard.css';

const NewsCard = ({ item }) => (
  <div className="news-card">
    <h3 className="news-card-title">{item.title}</h3>
    <div className="news-card-date">{item.date}</div>
    <div className="news-card-category">{item.category}</div>
  </div>
);

export default NewsCard;

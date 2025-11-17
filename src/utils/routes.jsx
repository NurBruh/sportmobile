import NewsPage from "../components/pages/NewsPage.jsx";
import CategoriesPage from "../components/pages/CategoriesPage.jsx";
import DetailPage from "../components/pages/DetailPage.jsx";
import CategoryPage from "../components/pages/CategoryPage.jsx";
import PostsPage from "../components/pages/PostsPage.jsx";
import { NEWS_PAGE_ROUTE, CATEGORIES_PAGE_ROUTE, POST_DETAIL_PAGE_ROUTE, CATEGORY_PAGE_ROUTE, POSTS_PAGE_ROUTE } from "./consts.jsx";

export const routes = [
    { path: NEWS_PAGE_ROUTE, element: NewsPage },
    { path: CATEGORIES_PAGE_ROUTE, element: CategoriesPage },
    { path: POST_DETAIL_PAGE_ROUTE, element: DetailPage },
    { path: CATEGORY_PAGE_ROUTE, element: CategoryPage },
    { path: POSTS_PAGE_ROUTE, element: PostsPage },
];

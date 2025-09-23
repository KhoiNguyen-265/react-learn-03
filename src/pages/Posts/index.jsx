import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import Loading from "../../components/Loading";
import styles from "./Posts.module.scss";
import Pagination from "../../components/Pagination";

function Posts() {
    const [params, setParams] = useSearchParams();
    const [page, setPage] = useState(() => +params.get("page") || 1);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts`)
            .then((res) => res.json())
            .then((data) => setPosts(data))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        setParams({ page });
    }, [params, page]);

    const postsPerPage = 20;
    const startIndex = (page - 1) * postsPerPage;
    const endIndex = startIndex + postsPerPage;
    const currentPosts = posts.slice(startIndex, endIndex);
    const totalPages = Math.ceil(posts.length / postsPerPage);

    return (
        <div className={styles.posts__inner}>
            {/* List */}
            <ul className={styles.posts__list}>
                {loading && <Loading />}
                {currentPosts.map((post) => (
                    <li key={post.id} className={styles.posts__item}>
                        <Link
                            className={styles.posts__link}
                            to={`/posts/${post.id}`}
                        >{`${post.id}. ${post.title}`}</Link>
                    </li>
                ))}
            </ul>

            {/* Pagination */}
            <div className={styles.pagination}>
                <button
                    className={styles.pagination__btn}
                    onClick={() => setPage(page - 1 > 0 ? page - 1 : 1)}
                >
                    Prev
                </button>
                {Array(totalPages)
                    .fill()
                    .map((_, index) => (
                        <button
                            className={`${styles.pagination__btn} ${
                                page === index + 1 ? styles.active : ""
                            }`}
                            key={index}
                            onClick={() => setPage(index + 1)}
                        >
                            {index + 1}
                        </button>
                    ))}
                <button
                    className={styles.pagination__btn}
                    onClick={() =>
                        setPage(page + 1 <= totalPages ? page + 1 : totalPages)
                    }
                >
                    Next
                </button>
            </div>
            {/* <Pagination
                    totalPages={totalPages}
                    currentPage={page}
                    onPageChange={(newPage) => setPage(newPage)}
                /> */}
        </div>
    );
}

export default Posts;

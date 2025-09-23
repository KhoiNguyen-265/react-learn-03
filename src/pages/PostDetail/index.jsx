import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Loading from "../../components/Loading";

import styles from "./PostDetail.module.scss";

function PostDetail() {
    const params = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState([]);
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`)
            .then((res) => {
                if (!res.ok) {
                    navigate("/posts", {
                        replace: true,
                    });
                    return;
                }
                return res.json();
            })
            .then((data) => setPost(data))
            .finally(() => setLoading(false));
    }, [params.id, navigate]);

    useEffect(() => {
        fetch(
            `https://jsonplaceholder.typicode.com/posts/${params.id}/comments`
        )
            .then((res) => res.json())
            .then((data) => setComments(data));
    }, [params.id]);

    return (
        <div>
            {loading && <Loading />}
            <div className={styles.post}>
                <h2 className={styles.post__title}>{post.title}</h2>
                <p className={styles.post__body}>{post.body}</p>
                <p className={styles.post__id}>{post.userId}</p>
            </div>
            <div className={styles.comments__list}>
                {comments.map((comment) => (
                    <div className={styles.comments__item} key={comment.id}>
                        <p>
                            <strong>Name:</strong> {comment.name}
                        </p>
                        <p>
                            <strong>Email:</strong> {comment.email}
                        </p>
                        <p>
                            <strong>Body:</strong> {comment.body}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default PostDetail;

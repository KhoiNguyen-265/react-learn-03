import styles from "./Pagination.module.scss";

function Pagination({ currentPage, totalPages, onPageChange }) {
    return (
        <div className={styles.pagination}>
            <button
                className={styles.btn}
                onClick={() => onPageChange(1)}
                disabled={currentPage === 1}
            >
                First
            </button>

            <button
                className={styles.btn}
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
            >
                Prev
            </button>

            {Array(totalPages)
                .fill()
                .map((_, index) => {
                    const page = index + 1;
                    const isActive = currentPage === page;
                    return (
                        <button
                            key={index}
                            disabled={isActive}
                            className={
                                isActive
                                    ? `${styles.active} ${styles.btn}`
                                    : styles.btn
                            }
                            onClick={() => onPageChange(page)}
                        >
                            {page}
                        </button>
                    );
                })}

            <button
                className={styles.btn}
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
            >
                Next
            </button>

            <button
                className={styles.btn}
                onClick={() => onPageChange(totalPages)}
                disabled={currentPage === totalPages}
            >
                Last
            </button>
        </div>
    );
}

export default Pagination;

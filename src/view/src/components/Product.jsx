import React, { useState } from 'react';
import axios from 'axios';

function Product({ products = [], onProductUpdated }) {
    const [deleting, setDeleting] = useState(null);
    const [error, setError] = useState("");

    const handleDelete = async (productname) => {
        if (!window.confirm(`Are you sure you want to delete "${productname}"?`)) {
            return;
        }

        setDeleting(productname);
        setError("");

        try {
            await axios.delete(`/api/product/delete-product/${productname}`);
            if (onProductUpdated) {
                onProductUpdated();
            }
        } catch (err) {
            setError(err.response?.data?.message || "Error deleting product");
        } finally {
            setDeleting(null);
        }
    };

    const safeProducts = Array.isArray(products) ? products : [];

    if (safeProducts.length === 0) {
        return <div style={styles.container}><p>No products yet. Add one to get started!</p></div>;
    }

    return (
        <div style={styles.container}>
            <h3>Saved Products ({safeProducts.length})</h3>
            {error && <p style={styles.error}>{error}</p>}
            <ul style={styles.productList}>
                {safeProducts.map((product) => (
                    <li key={product._id} style={styles.productItem}>
                        <div style={styles.productInfo}>
                            <span style={styles.productname}>{product.productname}</span>
                            <span style={styles.price}>${product.price.toFixed(2)}</span>
                        </div>
                        <button
                            onClick={() => handleDelete(product.productname)}
                            disabled={deleting === product.productname}
                            style={{
                                ...styles.deleteBtn,
                                opacity: deleting === product.productname ? 0.6 : 1,
                                cursor: deleting === product.productname ? 'not-allowed' : 'pointer',
                            }}
                        >
                            {deleting === product.productname ? "Deleting..." : "Delete"}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

const styles = {
    container: {
        padding: "20px",
        marginTop: "20px",
        backgroundColor: "#f9f9f9",
        borderRadius: "4px",
    },
    productList: {
        listStyle: "none",
        padding: "0",
        margin: "10px 0",
    },
    productItem: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px",
        marginBottom: "8px",
        border: "1px solid #ddd",
        borderRadius: "4px",
        backgroundColor: "white",
    },
    productInfo: {
        display: "flex",
        gap: "15px",
        flex: 1,
        alignItems: "center",
    },
    productname: {
        fontWeight: "500",
        minWidth: "150px",
    },
    price: {
        color: "#28a745",
        fontWeight: "600",
        fontSize: "14px",
    },
    deleteBtn: {
        padding: "6px 12px",
        backgroundColor: "#dc3545",
        color: "white",
        border: "none",
        borderRadius: "4px",
        fontSize: "12px",
    },
    error: {
        color: "red",
        fontSize: "12px",
        marginBottom: "10px",
    },
};

export default Product;
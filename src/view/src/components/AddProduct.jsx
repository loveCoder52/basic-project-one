import React from 'react';
import { useState, useMemo } from 'react';
import axios from 'axios';

function AddProduct({ onProductAdded, existingProducts = [] }) {
    const [productname, setProductname] = useState("");
    const [price, setPrice] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const existingProductNamesLower = useMemo(
        () => existingProducts.map(p => p.productname.toLowerCase()),
        [existingProducts]
    );

    const validateProduct = () => {
        const trimmedName = productname.trim();

        if (!trimmedName) {
            return "Product name cannot be empty";
        }

        if (trimmedName.length < 3) {
            return "Product name must be at least 3 characters long";
        }

        if (trimmedName.length > 50) {
            return "Product name must be at most 50 characters long";
        }

        if (existingProductNamesLower.includes(trimmedName.toLowerCase())) {
            return "Product already exists";
        }

        const priceNum = parseFloat(price);
        if (!price || isNaN(priceNum)) {
            return "Price must be a valid number";
        }

        if (priceNum <= 0) {
            return "Price must be greater than 0";
        }

        return "";
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        const validationError = validateProduct();
        if (validationError) {
            setError(validationError);
            return;
        }

        setLoading(true);

        try {
            await axios.post('/api/product/create-product', {
                productname: productname.trim(),
                price: parseFloat(price)
            });
            setProductname("");
            setPrice("");
            setSuccess("Product saved successfully!");
            setTimeout(() => setSuccess(""), 3000);
            if (onProductAdded) {
                onProductAdded();
            }
        } catch (error) {
            const errorMessage = error.response?.data?.message || "Error saving product";
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const validationError = validateProduct();
    const isFormValid = productname.trim() && price && !validationError;

    return (
        <div style={styles.container}>
            <form onSubmit={handleSubmit} style={styles.form}>
                <h4>Add a new product</h4>
                <div style={styles.inputGroup}>
                    <input
                        type="text"
                        value={productname}
                        onChange={(e) => setProductname(e.target.value)}
                        placeholder="Enter product name (3-50 characters)"
                        disabled={loading}
                        style={{
                            ...styles.input,
                            borderColor: error && productname ? "red" : "#ccc",
                        }}
                    />
                </div>
                <div style={styles.inputGroup}>
                    <input
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="Enter price"
                        disabled={loading}
                        step="0.01"
                        min="0"
                        style={{
                            ...styles.input,
                            borderColor: error && price ? "red" : "#ccc",
                        }}
                    />
                </div>
                <button
                    type='submit'
                    disabled={loading || !isFormValid}
                    style={{
                        ...styles.button,
                        opacity: (loading || !isFormValid) ? 0.6 : 1,
                        cursor: (loading || !isFormValid) ? 'not-allowed' : 'pointer',
                    }}
                >
                    {loading ? "Saving..." : "Save the product"}
                </button>
                {error && <p style={styles.error}>{error}</p>}
                {success && <p style={styles.success}>{success}</p>}
            </form>
        </div>
    );
}

const styles = {
    container: {
        padding: "20px",
        marginBottom: "20px",
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        maxWidth: "400px",
    },
    inputGroup: {
        display: "flex",
        flexDirection: "column",
        gap: "5px",
    },
    input: {
        padding: "10px",
        fontSize: "14px",
        border: "1px solid #ccc",
        borderRadius: "4px",
    },
    button: {
        padding: "10px 20px",
        fontSize: "14px",
        backgroundColor: "#28a745",
        color: "white",
        border: "none",
        borderRadius: "4px",
    },
    error: {
        color: "red",
        fontSize: "12px",
        margin: "5px 0",
    },
    success: {
        color: "green",
        fontSize: "12px",
        margin: "5px 0",
    },
};

export default AddProduct;

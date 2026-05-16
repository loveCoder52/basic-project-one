import React, { useState, useMemo } from 'react';
import axios from 'axios';

function AddUser({ onUserAdded, existingUsers = [] }) {
    const [username, setUsername] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Convert existing usernames to lowercase for case-insensitive comparison
    const existingUsernamesLower = useMemo(
        () => existingUsers.map(user => user.username.toLowerCase()),
        [existingUsers]
    );

    const validateUsername = (value) => {
        const trimmed = value.trim();

        // Check if empty
        if (!trimmed) {
            return "Username cannot be empty";
        }

        // Check minimum length (3 characters - from backend model)
        if (trimmed.length < 3) {
            return "Username must be at least 3 characters long";
        }

        // Check maximum length (30 characters - from backend model)
        if (trimmed.length > 30) {
            return "Username must be at most 30 characters long";
        }

        // Check for duplicates (case-insensitive - matching backend logic)
        if (existingUsernamesLower.includes(trimmed.toLowerCase())) {
            return "Username already exists";
        }

        return "";
    };

    const handleChange = (e) => {
        setUsername(e.target.value);
        setError("");
        setSuccess("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        // Client-side validation
        const validationError = validateUsername(username);
        if (validationError) {
            setError(validationError);
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post("/api/user/save-user", {
                username: username.trim()
            });
            setUsername("");
            setSuccess("Username saved successfully!");
            setTimeout(() => setSuccess(""), 3000);
            if (onUserAdded) {
                onUserAdded();
            }
        } catch (err) {
            // Backend error handling
            const errorMessage = err.response?.data?.message || "Error saving username";
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const validationError = validateUsername(username);
    const isFormValid = username.trim() && !validationError;

    return (
        <div style={styles.container}>
            <form onSubmit={handleSubmit} style={styles.form}>
                <h4>Enter username and save in the database</h4>
                <div style={styles.inputGroup}>
                    <input
                        type="text"
                        value={username}
                        onChange={handleChange}
                        placeholder="Enter username (3-30 characters)"
                        disabled={loading}
                        style={{
                            ...styles.input,
                            borderColor: error ? "red" : "#ccc",
                        }}
                    />
                    {username && validationError && (
                        <p style={styles.errorMessage}>{validationError}</p>
                    )}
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
                    {loading ? "Saving..." : "Save the name"}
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
        backgroundColor: "#007bff",
        color: "white",
        border: "none",
        borderRadius: "4px",
    },
    error: {
        color: "red",
        fontSize: "12px",
        margin: "5px 0",
    },
    errorMessage: {
        color: "#ff6b6b",
        fontSize: "12px",
        margin: "0",
    },
    success: {
        color: "green",
        fontSize: "12px",
        margin: "5px 0",
    },
};

export default AddUser;


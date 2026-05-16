import React, { useState } from 'react';
import axios from 'axios';

function User({ users = [], onUserUpdated }) {
    const [deleting, setDeleting] = useState(null);
    const [editing, setEditing] = useState(null);
    const [editUsername, setEditUsername] = useState("");
    const [error, setError] = useState("");

    const handleDelete = async (username) => {
        if (!window.confirm(`Are you sure you want to delete "${username}"?`)) {
            return;
        }

        setDeleting(username);
        setError("");

        try {
            await axios.delete(`/api/user/delete-user/${username}`);
            if (onUserUpdated) {
                onUserUpdated();
            }
        } catch (err) {
            setError(err.response?.data?.message || "Error deleting user");
        } finally {
            setDeleting(null);
        }
    };

    const startEdit = (user) => {
        setEditing(user._id);
        setEditUsername(user.username);
        setError("");
    };

    const cancelEdit = () => {
        setEditing(null);
        setEditUsername("");
        setError("");
    };

    const handleUpdate = async (oldUsername, userId) => {
        const newUsername = editUsername.trim();

        // Validation
        if (!newUsername) {
            setError("Username cannot be empty");
            return;
        }

        if (newUsername.length < 3) {
            setError("Username must be at least 3 characters long");
            return;
        }

        if (newUsername.length > 30) {
            setError("Username must be at most 30 characters long");
            return;
        }

        if (newUsername === oldUsername) {
            setError("New username must be different from current");
            return;
        }

        // Check for duplicates
        const isDuplicate = users.some(
            u => u.username.toLowerCase() === newUsername.toLowerCase() && u.username !== oldUsername
        );
        if (isDuplicate) {
            setError("Username already exists");
            return;
        }

        setError("");
        setEditing(null);

        try {
            await axios.patch(`/api/user/update-user/${oldUsername}`, {
                username: newUsername
            });
            if (onUserUpdated) {
                onUserUpdated();
            }
        } catch (err) {
            setError(err.response?.data?.message || "Error updating user");
            setEditing(userId);
            setEditUsername(oldUsername);
        }
    };

    if (users.length === 0) {
        return <div style={styles.container}><p>No users yet. Add one to get started!</p></div>;
    }

    return (
        <div style={styles.container}>
            <h3>Saved Users ({users.length})</h3>
            {error && <p style={styles.error}>{error}</p>}
            <ul style={styles.userList}>
                {users.map((user) => (
                    <li key={user._id} style={styles.userItem}>
                        {editing === user._id ? (
                            <div style={styles.editForm}>
                                <input
                                    type="text"
                                    value={editUsername}
                                    onChange={(e) => setEditUsername(e.target.value)}
                                    placeholder="Enter new username"
                                    autoFocus
                                    style={styles.editInput}
                                />
                                <div style={styles.buttonGroup}>
                                    <button
                                        onClick={() => handleUpdate(user.username, user._id)}
                                        style={{...styles.saveBtn}}
                                    >
                                        Save
                                    </button>
                                    <button
                                        onClick={cancelEdit}
                                        style={{...styles.cancelBtn}}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <span style={styles.username}>{user.username}</span>
                                <div style={styles.buttonGroup}>
                                    <button
                                        onClick={() => startEdit(user)}
                                        style={{...styles.editBtn}}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(user.username)}
                                        disabled={deleting === user.username}
                                        style={{
                                            ...styles.deleteBtn,
                                            opacity: deleting === user.username ? 0.6 : 1,
                                            cursor: deleting === user.username ? 'not-allowed' : 'pointer',
                                        }}
                                    >
                                        {deleting === user.username ? "Deleting..." : "Delete"}
                                    </button>
                                </div>
                            </>
                        )}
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
    userList: {
        listStyle: "none",
        padding: "0",
        margin: "10px 0",
    },
    userItem: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px",
        marginBottom: "8px",
        border: "1px solid #ddd",
        borderRadius: "4px",
        backgroundColor: "white",
    },
    username: {
        fontWeight: "500",
        flex: 1,
    },
    editForm: {
        display: "flex",
        gap: "8px",
        flex: 1,
        alignItems: "center",
    },
    editInput: {
        padding: "8px",
        fontSize: "14px",
        border: "1px solid #007bff",
        borderRadius: "4px",
        flex: 1,
    },
    buttonGroup: {
        display: "flex",
        gap: "8px",
    },
    editBtn: {
        padding: "6px 12px",
        backgroundColor: "#007bff",
        color: "white",
        border: "none",
        borderRadius: "4px",
        fontSize: "12px",
        cursor: "pointer",
    },
    saveBtn: {
        padding: "6px 12px",
        backgroundColor: "#28a745",
        color: "white",
        border: "none",
        borderRadius: "4px",
        fontSize: "12px",
        cursor: "pointer",
    },
    cancelBtn: {
        padding: "6px 12px",
        backgroundColor: "#6c757d",
        color: "white",
        border: "none",
        borderRadius: "4px",
        fontSize: "12px",
        cursor: "pointer",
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

export default User;

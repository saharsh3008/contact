import { useEffect, useState } from 'react';

interface Submission {
    id: number;
    name: string;
    email: string;
    subject: string;
    message: string;
    createdAt: string;
}

export default function AdminDashboard() {
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchSubmissions = () => {
        fetch('http://localhost:5000/api/contact')
            .then(res => res.json())
            .then(data => {
                setSubmissions(data.submissions);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchSubmissions();
    }, []);

    const handleDelete = async (id: number) => {
        if (!window.confirm("Are you sure you want to delete this submission?")) return;

        try {
            const res = await fetch(`http://localhost:5000/api/contact/${id}`, {
                method: 'DELETE'
            });
            if (res.ok) {
                setSubmissions(prev => prev.filter(sub => sub.id !== id));
            } else {
                alert("Failed to delete submission");
            }
        } catch (err) {
            console.error("Error deleting:", err);
            alert("Error deleting submission");
        }
    };

    if (loading) return <div style={{ textAlign: 'center' }}>Loading...</div>;

    return (
        <div className="card" style={{ maxWidth: '900px' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Submissions</h2>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Subject</th>
                            <th>Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {submissions.map(sub => (
                            <tr key={sub.id}>
                                <td>{sub.id}</td>
                                <td>{sub.name}</td>
                                <td>{sub.subject}</td>
                                <td>{new Date(sub.createdAt).toLocaleDateString()} {new Date(sub.createdAt).toLocaleTimeString()}</td>
                                <td>
                                    <button
                                        onClick={() => handleDelete(sub.id)}
                                        style={{
                                            padding: '0.4rem 0.8rem',
                                            fontSize: '0.8rem',
                                            background: '#ef4444',
                                            width: 'auto'
                                        }}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {submissions.length === 0 && (
                            <tr>
                                <td colSpan={5} style={{ textAlign: 'center' }}>No submissions yet</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

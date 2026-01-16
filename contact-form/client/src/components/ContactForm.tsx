import { useRef, useEffect, useState, ChangeEvent, FormEvent } from 'react';
import SuccessScreen from './SuccessScreen';

interface FormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

interface ValidationErrors {
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
}

export default function ContactForm() {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [errors, setErrors] = useState<ValidationErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [serverError, setServerError] = useState('');
    const [touched, setTouched] = useState<Record<string, boolean>>({});

    const subjects = [
        "General Inquiry",
        "Technical Support",
        "Feedback",
        "Partnership",
        "Other"
    ];

    // Validation Logic
    const validateField = (name: string, value: string): string | undefined => {
        switch (name) {
            case 'name':
                if (!value || value.trim().length < 2) return "Name must be at least 2 characters";
                return undefined;
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!value || !emailRegex.test(value)) return "Invalid email format";
                return undefined;
            case 'subject':
                if (!value) return "Subject is required";
                return undefined;
            case 'message':
                if (!value || value.trim().length < 10) return "Message must be at least 10 characters";
                return undefined;
            default:
                return undefined;
        }
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Real-time validation if touched
        if (touched[name]) {
            const error = validateField(name, value);
            setErrors(prev => ({
                ...prev,
                [name]: error
            }));
        }
    };

    const handleBlur = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));
        const error = validateField(name, value);
        setErrors(prev => ({
            ...prev,
            [name]: error
        }));
    };

    const handleClear = () => {
        if (window.confirm("Are you sure you want to clear the form?")) {
            setFormData({ name: '', email: '', subject: '', message: '' });
            setErrors({});
            setTouched({});
            setServerError('');
        }
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setServerError('');

        // Validate all fields
        const newErrors: ValidationErrors = {};
        let isValid = true;

        (Object.keys(formData) as Array<keyof FormData>).forEach(key => {
            const error = validateField(key, formData[key]);
            if (error) {
                newErrors[key] = error;
                isValid = false;
            }
        });

        setErrors(newErrors);
        setTouched({ name: true, email: true, subject: true, message: true });

        if (!isValid) return;

        setIsSubmitting(true);
        try {
            const response = await fetch('http://localhost:5000/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.status === 201) {
                setIsSuccess(true);
            } else if (response.status === 400) {
                setErrors(data.errors || {});
                if (data.message) setServerError(data.message);
            } else {
                setServerError('Something went wrong. Please try again.');
            }
        } catch (error) {
            setServerError('Failed to connect to server. Ensure backend is running.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSuccess) {
        return <SuccessScreen onReset={() => {
            setIsSuccess(false);
            setFormData({ name: '', email: '', subject: '', message: '' });
            setErrors({});
            setTouched({});
            setServerError('');
        }} />;
    }

    return (
        <div className="card">
            <form onSubmit={handleSubmit} noValidate>
                {serverError && <div className="error-msg" style={{ marginBottom: '1rem', textAlign: 'center' }}>{serverError}</div>}

                <div className="form-group">
                    <label htmlFor="name">Name <span style={{ color: 'var(--accent)' }}>*</span></label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="John Doe"
                        className={errors.name ? 'input-error' : ''}
                    />
                    {errors.name && <div className="error-msg">{errors.name}</div>}
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email <span style={{ color: 'var(--accent)' }}>*</span></label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="john@example.com"
                    />
                    {errors.email && <div className="error-msg">{errors.email}</div>}
                </div>

                <div className="form-group">
                    <label htmlFor="subject">Subject <span style={{ color: 'var(--accent)' }}>*</span></label>
                    <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        onBlur={handleBlur}
                    >
                        <option value="">Select a subject</option>
                        {subjects.map(sub => (
                            <option key={sub} value={sub}>{sub}</option>
                        ))}
                    </select>
                    {errors.subject && <div className="error-msg">{errors.subject}</div>}
                </div>

                <div className="form-group">
                    <label htmlFor="message">Message <span style={{ color: 'var(--accent)' }}>*</span></label>
                    <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Hello, I have a question..."
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.25rem' }}>
                        {errors.message ? <div className="error-msg">{errors.message}</div> : <div></div>}
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                            {formData.message.length} chars
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button type="button" onClick={handleClear} style={{ background: 'transparent', border: '1px solid var(--border)', width: '30%' }}>
                        Clear
                    </button>
                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                </div>
            </form>
        </div>
    );
}

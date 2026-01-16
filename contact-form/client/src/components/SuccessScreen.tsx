interface Props {
    onReset: () => void;
}

export default function SuccessScreen({ onReset }: Props) {
    return (
        <div className="card success-screen">
            <div className="success-icon">✨</div>
            <h2>Thank you for your message!</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                We’ll get back to you soon.
            </p>
            <button onClick={onReset}>Send Another Message</button>
        </div>
    );
}

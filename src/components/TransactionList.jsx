import React from 'react';

function TransactionList({ transactions, dispatch }) {
    if (transactions.length === 0) {
        return <p style={styles.empty}>No transactions yet.</p>;
    }

    return (
        <div style={styles.wrapper}>
            {transactions.map(t => (
                <div key={t.id} style={styles.item}>
                    <div>
                        <p style={styles.label}>{t.label}</p>
                        <p style={{
                            ...styles.amount,
                            color: t.type === 'income' ? '#4caf50' : '#f44336'
                        }}>
                            {t.type === 'income' ? '+' : '-'}₹{t.amount.toFixed(2)}
                        </p>
                    </div>
                    <button
                        onClick={() => dispatch({ type: 'DELETE_TRANSACTION', payload: t.id })}
                        style={styles.deleteBtn}
                    >
                        ✕
                    </button>
                </div>
            ))}
        </div>
    );
}

const styles = {
    wrapper: {
        width: '100%',
        maxWidth: '480px'
    },
    item: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(255,255,255,0.06)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '8px',
        padding: '12px 16px',
        marginBottom: '8px'
    },
    label: {
        fontSize: '15px',
        color: '#ffffff',
        margin: '0 0 4px'
    },
    amount: {
        fontSize: '14px',
        fontWeight: '600',
        margin: 0
    },
    deleteBtn: {
        background: 'none',
        border: 'none',
        color: 'rgba(255,255,255,0.4)',
        fontSize: '16px',
        cursor: 'pointer'
    },
    empty: {
        color: 'rgba(255,255,255,0.4)',
        fontSize: '14px',
        textAlign: 'center'
    }
};

export default TransactionList;
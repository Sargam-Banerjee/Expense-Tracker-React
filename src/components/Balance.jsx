import React from 'react';

function Balance({ balance, income, expense }) {
    return (
        <div style={styles.wrapper}>
            <div style={styles.balance}>
                <p style={styles.label}>Total Balance</p>
                <h2 style={{
                    ...styles.amount,
                    color: balance >= 0 ? '#4caf50' : '#f44336'
                }}>
                    ₹{balance.toFixed(2)}
                </h2>
            </div>
            <div style={styles.row}>
                <div style={styles.box}>
                    <p style={styles.label}>Income</p>
                    <p style={{...styles.sub, color: '#4caf50'}}>+₹{income.toFixed(2)}</p>
                </div>
                <div style={styles.box}>
                    <p style={styles.label}>Expenses</p>
                    <p style={{...styles.sub, color: '#f44336'}}>-₹{expense.toFixed(2)}</p>
                </div>
            </div>
        </div>
    );
}

const styles = {
    wrapper: {
        width: '100%',
        maxWidth: '480px',
        background: 'rgba(255,255,255,0.06)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '16px',
        padding: '24px',
        marginBottom: '20px',
        textAlign: 'center'
    },
    balance: { marginBottom: '16px' },
    label: {
        fontSize: '13px',
        color: 'rgba(255,255,255,0.5)',
        marginBottom: '6px'
    },
    amount: {
        fontSize: '40px',
        fontWeight: '700',
        margin: 0
    },
    row: {
        display: 'flex',
        justifyContent: 'space-around',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        paddingTop: '16px'
    },
    box: { textAlign: 'center' },
    sub: {
        fontSize: '18px',
        fontWeight: '600',
        margin: 0
    }
};

export default Balance;
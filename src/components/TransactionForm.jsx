import React, { useState } from 'react';

function TransactionForm({ dispatch }) {
    const [label, setLabel] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('income');

    const handleSubmit = () => {
        if (!label.trim() || !amount || isNaN(amount)) return;
        dispatch({
            type: 'ADD_TRANSACTION',
            payload: {
                label: label.trim(),
                amount: parseFloat(amount),
                type
            }
        });
        setLabel('');
        setAmount('');
    };

    return (
        <div style={styles.wrapper}>
            <input
                type="text"
                placeholder="Label (e.g. Salary, Rent)"
                value={label}
                onChange={e => setLabel(e.target.value)}
                style={styles.input}
            />
            <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                style={styles.input}
            />
            <div style={styles.row}>
                <select
                    value={type}
                    onChange={e => setType(e.target.value)}
                    style={styles.select}
                >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>
                <button onClick={handleSubmit} style={styles.button}>
                    Add
                </button>
            </div>
        </div>
    );
}

const styles = {
    wrapper: {
        width: '100%',
        maxWidth: '480px',
        marginBottom: '20px'
    },
    input: {
        width: '100%',
        padding: '12px 16px',
        borderRadius: '8px',
        border: '1px solid rgba(255,255,255,0.15)',
        background: 'rgba(255,255,255,0.08)',
        color: '#ffffff',
        fontSize: '15px',
        outline: 'none',
        marginBottom: '10px',
        boxSizing: 'border-box'
    },
    row: {
        display: 'flex',
        gap: '10px'
    },
    select: {
        flex: 1,
        padding: '12px 16px',
        borderRadius: '8px',
        border: '1px solid rgba(255,255,255,0.15)',
        background: 'rgba(255,255,255,0.08)',
        color: '#ffffff',
        fontSize: '15px',
        outline: 'none'
    },
    button: {
        padding: '12px 24px',
        background: 'linear-gradient(135deg, #7c4dff, #448aff)',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '15px',
        cursor: 'pointer'
    }
};

export default TransactionForm;
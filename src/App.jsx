import React, { useReducer } from 'react';
import Balance from './components/Balance';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import ExpenseChart from './components/ExpenseChart';

function reducer(state, action) {
    switch (action.type) {
        case 'ADD_TRANSACTION':
            return [...state, {
                id: Date.now(),
                label: action.payload.label,
                amount: action.payload.amount,
                type: action.payload.type
            }];
        case 'DELETE_TRANSACTION':
            return state.filter(t => t.id !== action.payload);
        default:
            return state;
    }
}

function App() {
    const [transactions, dispatch] = useReducer(reducer, []);

    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

    const expense = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    const balance = income - expense;

    return (
        <div style={styles.container}>
            <h1 style={styles.heading}>Expense Tracker</h1>
            <Balance balance={balance} income={income} expense={expense} />
            <ExpenseChart income={income} expense={expense} />
            <TransactionForm dispatch={dispatch} />
            <TransactionList transactions={transactions} dispatch={dispatch} />
        </div>
    );
}

const styles = {
    container: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '60px 20px',
        fontFamily: 'Segoe UI, sans-serif',
        color: '#ffffff'
    },
    heading: {
        fontSize: '32px',
        marginBottom: '24px',
        background: 'linear-gradient(90deg, #e040fb, #7c4dff, #448aff)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
    }
};

export default App;

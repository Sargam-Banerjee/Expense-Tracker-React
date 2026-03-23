import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

function ExpenseChart({ income, expense }) {
    if (income === 0 && expense === 0) return null;

    const data = {
        labels: ['Income', 'Expenses'],
        datasets: [{
            data: [income, expense],
            backgroundColor: ['#4caf50', '#f44336'],
            borderColor: ['#4caf50', '#f44336'],
            borderWidth: 1
        }]
    };

    const options = {
        plugins: {
            legend: {
                labels: { color: '#ffffff', font: { size: 13 } }
            }
        }
    };

    return (
        <div style={styles.wrapper}>
            <Doughnut data={data} options={options} />
        </div>
    );
}

const styles = {
    wrapper: {
        width: '200px',
        height: '200px',
        marginBottom: '20px'
    }
};

export default ExpenseChart;
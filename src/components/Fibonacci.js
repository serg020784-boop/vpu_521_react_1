import './Fibonacci.css';
import { useState } from 'react';

function Fibonacci({ setActiveTab }) {
    const [n, setN] = useState('');
    const [result, setResult] = useState('');
    const [error, setError] = useState('');

    const calculate = () => {
        const num = parseInt(n, 10);

        if (isNaN(num) || num < 0) {
            setError('Введите корректное неотрицательное число');
            setResult('');
            return;
        }

        if (num > 50) {
            setError('Для корректной работы рекомендуется вводить число до 50');
        } else {
            setError('');
        }

        // Алгоритм вычисления
        let sequence = [];
        let a = 0, b = 1;
        for (let i = 0; i <= num; i++) {
            sequence.push(a);
            [a, b] = [b, a + b]; // swap
        }

        setResult(sequence.join(', '));
    };

    return (
        <div className="fibonacci-page">
            <div className="fibonacci-clean-window">
                <div className="fibonacci-header">
                    <h2>Последовательность Фибоначчи</h2>
                    <button
                        className="back-home-btn"
                        onClick={() => setActiveTab('Главная')}
                        type="button"
                    >
                        ← На главную
                    </button>
                </div>

                <p>Введите номер n, чтобы получить первые n+1 чисел</p>

                <div className="fibonacci-controls">
                    <input
                        type="number"
                        placeholder="n"
                        min="0"
                        value={n}
                        onChange={(e) => setN(e.target.value)}
                    />
                    <button onClick={calculate}>Вычислить</button>
                </div>

                {error && <div className="fibonacci-error">{error}</div>}

                <div className="fibonacci-result">
                    {result ? result : 'Здесь появится результат'}
                </div>
            </div>
        </div>
    );
}

export default Fibonacci;

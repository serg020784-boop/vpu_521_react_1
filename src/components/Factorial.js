import './Factorial.css';
import { useState } from 'react';

function Factorial({ setActiveTab }) {
    const [n, setN] = useState('');
    const [result, setResult] = useState('');
    const [error, setError] = useState('');

    const calculate = () => {
        const num = parseInt(n, 10);

        // Валидация
        if (isNaN(num) || num < 0) {
            setError('Введите корректное неотрицательное целое число');
            setResult('');
            return;
        }
        if (num > 20) {
            setError('Максимум для точного расчета: 20 (в JS числа теряют точность)');
            setResult('');
            return;
        }

        setError('');

        // Вычисление факториала
        let factorial = 1;
        for (let i = 2; i <= num; i++) {
            factorial *= i;
        }
        setResult(factorial.toString());
    };

    return (
        <div className="factorial-page">
            <div className="factorial-clean-window">
                <div className="factorial-header">
                    <h2>Факториал числа</h2>
                    <button
                        className="back-home-btn"
                        onClick={() => setActiveTab('Главная')}
                        type="button"
                    >
                        ← На главную
                    </button>
                </div>

                <p>Введите n, чтобы вычислить n!</p>

                <div className="factorial-controls">
                    <input
                        type="number"
                        placeholder="n"
                        min="0"
                        max="20"
                        value={n}
                        onChange={(e) => setN(e.target.value)}
                    />
                    <button onClick={calculate}>Вычислить</button>
                </div>

                {error && <div className="factorial-error">{error}</div>}

                <div className="factorial-result">
                    {result ? result : 'Результат появится здесь'}
                </div>
            </div>
        </div>
    );
}

export default Factorial;

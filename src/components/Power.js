import './Power.css';
import { useState } from 'react';

function Power({ setActiveTab }) {
    const [base, setBase] = useState('');
    const [exponent, setExponent] = useState('');
    const [result, setResult] = useState('');
    const [error, setError] = useState('');

    const calculate = () => {
        const b = parseFloat(base);
        const e = parseFloat(exponent);

        // Валидация
        if (isNaN(b) || isNaN(e)) {
            setError('Введите корректные числа');
            setResult('');
            return;
        }

        // Проверка на переполнение (очень большие числа)
        if (Math.abs(b) > 100 && Math.abs(e) > 10) {
            setError('Слишком большие числа, результат будет бесконечностью');
            setResult('Infinity');
            return;
        }

        setError('');

        // Вычисление
        const res = Math.pow(b, e);
        setResult(res.toString());
    };

    return (
        <div className="power-page">
            <div className="power-clean-window">
                <div className="power-header">
                    <h2>Возведение в степень</h2>
                    <button
                        className="back-home-btn"
                        onClick={() => setActiveTab('Главная')}
                        type="button"
                    >
                        ← На главную
                    </button>
                </div>

                <p>Введите основание и степень</p>

                <div className="power-controls">
                    <input
                        type="number"
                        placeholder="Основание"
                        value={base}
                        onChange={(e) => setBase(e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Степень"
                        value={exponent}
                        onChange={(e) => setExponent(e.target.value)}
                    />
                    <button onClick={calculate}>Вычислить</button>
                </div>

                {error && <div className="power-error">{error}</div>}

                <div className="power-result">
                    {result ? result : 'Результат появится здесь'}
                </div>
            </div>
        </div>
    );
}

export default Power;

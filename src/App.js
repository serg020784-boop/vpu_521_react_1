import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Main from './components/Main';
import Factorial from './components/Factorial';
import Fibonacci from './components/Fibonacci';
import Power from './components/Power';
import data from './icons/db.json';

function App() {
    const [activeTab, setActiveTab] = useState('Главная');

    let menu = {
        "Главная": "/index",
        "Магазин": "/shop",
        "Новости": "/news",
        "О компании": "/about",
        "Контакты": "/contacts",
        "Факториал": "/factorial",
        "Фибоначи": "/fibonacci",
        "Степень": "/power"
    };

    let db = data.people;

    // Компоненты для вкладок
    const pages = {
        'Факториал': <Factorial setActiveTab={setActiveTab} />,
        'Фибоначи': <Fibonacci setActiveTab={setActiveTab} />,
        'Степень': <Power setActiveTab={setActiveTab} />
    };

    // логика отображения контента
    const renderContent = () => {
        if (activeTab === 'Главная') {
            return <Main db={db} />;
        }
        return pages[activeTab] || <div>Страница не найдена</div>;
    };

    return (
        <div className="App">
            <Header />
            <Nav menu={menu} activeTab={activeTab} setActiveTab={setActiveTab} />

            {/* зона для Main или вкладки */}
            <div className="content-area">
                {renderContent()}
            </div>

            <Footer />
        </div>
    );
}

export default App;

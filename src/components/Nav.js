import './Nav.css';

function Nav(props) {
    const { menu, activeTab, setActiveTab } = props;

    return (
        <nav>
            <ul>
                {Object.keys(menu).map(element => {
                    const isActive = activeTab === element;
                    return (
                        <li
                            key={element}
                            className={isActive ? 'active' : ''}
                        >
                            <button
                                type="button"
                                onClick={() => {
                                    console.log('Клик:', element); // для отладки
                                    setActiveTab(element);
                                }}
                                className={isActive ? 'active-link' : ''}
                            >
                                {element}
                            </button>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}

export default Nav;

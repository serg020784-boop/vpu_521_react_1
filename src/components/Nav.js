import './Nav.css';

// Пропсы (props) данные, которые передаются компоненту извне (используются для настройки компонентов)

function Nav(props) {
    return (
        <nav>
            <ul>
                {
                    Object.keys(props.menu).map(
                        element => {
                            return <li key={element}><a href={props.menu[element]}>{element}</a></li>
                        }
                    )
                }
            </ul>
        </nav>
    )
}

export default Nav;
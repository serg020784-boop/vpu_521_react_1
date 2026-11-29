import './Main.css'
import Card from './Card';
//import dbData from './db.json';

function Main(props) {
    // props
    return (
        <main>
            {/*<h1>Введение в React</h1>*/}
            {/*<p1>React - это фреймворк для создания SPA</p1>*/}
            {
                //console.log(props.db)
                Object.keys(props.db).map(
                    element => {
                        return <Card key={element} persone={ props.db[element] }/>
                    }
                )
            }
            
        </main>
    )
}

export default Main;
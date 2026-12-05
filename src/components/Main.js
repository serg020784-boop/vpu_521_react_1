import './Main.css'
import Card from './Card';

function Main(props) {
    // props
    return (
        <main>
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
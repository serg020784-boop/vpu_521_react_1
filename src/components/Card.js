import './Card.css';
import male from '../icons/male.png'
import female from '../icons/female.png'

function Card(props) {
    return (
        <div className='card'>
            <img src={props.persone.photo} /><br />
            <img className="pol" src={ props.person.pol == "male" ? male : female }/>
            <div className="name">{ props.persone.name }{ props.persone.surname }{ props.persone.age }</div>
            
        </div>
    )
}

export default Card;
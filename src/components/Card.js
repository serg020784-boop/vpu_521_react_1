import './Card.css';

function Card(props) {
    return (
        <div className='card'>
            <img src={props.persone.photo} />
            <div className="name">{ props.persone.name }{ props.persone.surname }</div>
            <div className="age">{ props.persone.age }</div>
        </div>
    )
}

export default Card;
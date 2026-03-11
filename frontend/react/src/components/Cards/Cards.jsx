// import "./Cards.css"
import database from './db.json'

function Cards() {

    const partners = database.db.partners


    return (

        <div className="cards cards-restaurants">
            {partners.map(el => (
                <a href="/" className="card card-restaurant" key={el.name}>
                    <img src={el.image} alt={el.name} className="card-image" />
                    <div className="card-text">
                        <div className="card-heading">
                            <h3 className="card-title">{el.name}</h3>
                            <span className="card-tag tag">{el.time_of_delivery} мин</span>
                        </div>
                        <div className="card-info">
                            <div className="rating">
                                {el.stars}
                            </div>
                            <div className="price">От {el.price} ₽</div>
                            <div className="category">{el.kitchen}</div>
                        </div>
                    </div>
                </a>
            ))}
        </div>
    )
}

export default Cards
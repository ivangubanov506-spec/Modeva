import sliderone from "../img/slider-1.png"
import slidertwo from "../img/slider-2.png"
import slidertree from "../img/slider-3.png"

function Slider () {
    return(
        <div className="slider">
            <div className="container">
                <div className="slider_inner">
                    <div className="slider_item">
                        <img src={sliderone} alt="" />
                        <h1 className="slider_name slider_position">formal woman</h1>
                        <img className="slider_img" src={slidertwo} alt="" />
                        <h1 className="slider_name slider_position-2">formal Men</h1>
                    </div>
                    <div className="slider_item">
                        <img src={slidertree} alt="" />
                        <h1 className="slider_name slider_position-3">Casual Style</h1>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Slider
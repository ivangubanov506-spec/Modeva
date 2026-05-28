import img from "../img/hero-img.png"
import scroll from "../img/scroll.svg"
function Hero () {
    return (
       <div className="hero">
        <div className="container">
            <div className="hero_left">
                <h3 className="hero_title">made in Indonesia, dedicated to Indonesia</h3>
                <h1 className="hero_subtitle">Discover the Art  of <br /> Dressing Up</h1>
            </div>
            <div className="hero_right">
                <div className="hero_content">
                    <img src={img} alt="" className="hero_img" />
                    <div className="hero_content-inner">
                        <h2 className="hero_name">Product Name in Here</h2>
                        <h3 className="hero_subname">IDR 300.000</h3>
                        <a href="#shop" className="hero_shop">SHOP NOW</a>
                    </div>
                </div>
                <div className="hero_content">
                    <div className="hero_content-inner">
                        <h2 className="hero_name">Product Name in Here</h2>
                        <h3 className="hero_subname">IDR 300.000</h3>
                        <a href="#shop" className="hero_shop">SHOP NOW</a>
                    </div>
                     <img src={img} alt="" className="hero_img" />
                </div>
            </div>
        </div>
       </div>
    )
}
export default Hero
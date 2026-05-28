import one from "../img/section-1.png"
import two from "../img/section-2.png"
import tree from "../img/section-3.png"
import four from "../img/section-4.png"
import aroow from "../img/arrow-right.svg"
import star from "../img/star.svg"
function Section () {
    return (
        <section className="section">
            <div className="container">
                <h1 className="section_title">the best dress for the best woman</h1>
                <header className="section_header">
                    <div className="section_item">
                        <img src={one} alt="" />
                        <h3 className="section_category">Product Category</h3>
                        <h2 className="section_name">Product Name</h2>
                        <h4 className="section_xxl">IDR XXX</h4>
                         <div className="section_content">
                            <img className="section_star" src={star} alt="" />
                            <h3 className="section_span">4.95</h3>
                         </div>
                    </div>
                    <div className="section_item">
                        <img src={two} alt="" />
                         <h3 className="section_category">Product Category</h3>
                         <h2 className="section_name">Product Name</h2>
                         <h4 className="section_xxl">IDR XXX</h4>
                         <div className="section_content">
                            <img className="section_star" src={star} alt="" />
                            <h3 className="section_span">4.95</h3>
                         </div>
                    </div>
                    <div className="section_item">
                        <img src={tree} alt="" />
                         <h3 className="section_category">Product Category</h3>
                         <h2 className="section_name">Product Name</h2>
                         <h4 className="section_xxl">IDR XXX</h4>
                          <div className="section_content">
                            <img className="section_star" src={star} alt="" />
                            <h3 className="section_span">4.95</h3>
                         </div>
                    </div>
                    <div className="section_item">
                        <img  src={four} alt="" />
                         <h3 className="section_category">Product Category</h3>
                         <h2 className="section_name">Product Name</h2>
                         <h4 className="section_xxl">IDR XXX</h4>
                          <div className="section_content">
                            <img className="section_star" src={star} alt="" />
                            <h3 className="section_span">4.95</h3>
                         </div>
                    </div>
                </header>
                <div className="section_footer">
                    <a className="section_btn" href="#SEE MORE">SEE MORE   <img className="section_icon" src={aroow} alt="aroow" /></a>
                </div>
            </div>
        </section>
    )
}

export default Section
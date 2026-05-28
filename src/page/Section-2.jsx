import five from "../img/section-5.png"
import sex from "../img/section-6.png"
import seven from "../img/section-7.png"
import night from "../img/section-8.png"

import aroow from "../img/arrow-right.svg"
import star from "../img/star.svg"

function Section () {
    return (
        <section className="section">
            <div className="container">
                <h1 className="section_title">Best outfit for your happiness</h1>
                <header className="section_header">
                    <div className="section_item">
                        <img src={five} alt="" />
                        <h3 className="section_category">Product Category</h3>
                        <h2 className="section_name">Product Name</h2>
                        <h4 className="section_xxl">IDR XXX</h4>
                         <div className="section_content">
                            <img className="section_star" src={star} alt="" />
                            <h3 className="section_span">4.95</h3>
                         </div>
                    </div>
                    <div className="section_item">
                        <img src={sex} alt="" />
                         <h3 className="section_category">Product Category</h3>
                         <h2 className="section_name">Product Name</h2>
                         <h4 className="section_xxl">IDR XXX</h4>
                         <div className="section_content">
                            <img className="section_star" src={star} alt="" />
                            <h2 className="section_span">4.95</h2>
                         </div>
                    </div>
                    <div className="section_item">
                        <img src={seven} alt="" />
                         <h3 className="section_category">Product Category</h3>
                         <h2 className="section_name">Product Name</h2>
                         <h4 className="section_xxl">IDR XXX</h4>
                          <div className="section_content">
                            <img className="section_star" src={star} alt="" />
                            <h3 className="section_span">4.95</h3>
                         </div>
                    </div>
                    <div className="section_item">
                        <img src={night} alt="" />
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
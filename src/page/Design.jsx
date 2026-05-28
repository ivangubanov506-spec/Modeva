import like from "../img/like.svg"
import call from "../img/call.svg"
import union from "../img/Union.svg"
import sub from "../img/Subtract.svg"

function Design () {
    return (
       <div className="design">
        <div className="container">

            <section className="design_content">

                <div className="design_item">
                    <div className="design_inner">
                        <div className="design_subinner">
                            <img src={like} alt="" className="design_img" />
                            <h1 className="design_title">100% Satisfaction Guaranteed  </h1>
                            <p className="design_text">Lorem ipsum dolor sit amet consectetur. Suspendisse laoreet scelerisque morbi vulputate. Quisque bibendum eget id diam elementum fringilla duis. </p>
                        </div>
                    </div>
                </div>

                <div className="design_item">
                    <div className="design_inner-2">
                        <div className="design_content_inner">
                            <img src={call} alt="" className="design_icon design_img" />
                            <h1 className="design_title design_title-2">24/7 Online Service</h1>
                            <p className="design_text design_title-2">Lorem ipsum dolor sit amet consectetur. Suspendisse laoreet scelerisque morbi <br /> vulputate. Quisque bibendum eget id diam elementum fringilla duis. </p>
                        </div>
                    </div>
                    <div className="design_inner-2 design_inner-3">
                         <div className="design_content_inner">
                            <img src={union} alt="" className="design_icon design_img" />
                            <h1 className="design_title design_title-2">Fast Delivery</h1>
                            <p className="design_text design_title-2">Lorem ipsum dolor sit amet consectetur. Suspendisse laoreet scelerisque morbi <br /> vulputate. Quisque bibendum eget id diam elementum fringilla duis. </p>
                        </div>
                    </div>
                </div>

                <div className="design_item">
                    <div className="design_inner">
                        <div className="design_subinner">
                            <img src={sub} alt="" className="design_img" />
                            <h1 className="design_title">Payment With <br /> Secure System</h1>
                            <p className="design_text">Lorem ipsum dolor sit amet consectetur. Suspendisse laoreet scelerisque morbi vulputate. Quisque bibendum eget id diam elementum fringilla duis. </p>
                        </div>
                    </div>
                </div>

            </section>

        </div>
       </div>
    )
}

export default Design
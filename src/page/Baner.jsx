import close from "../img/close.svg"
function Baner () {
    return(
        <div className="baner">
            <div className="container">
                <div className="baner_inner">
                    <img src={close} alt="close" className="baner_img" />
                    <h1 className="baner_title">Discount 20% For New Member, <b className="baner_weight">ONLY FOR TODAY!!</b></h1>
                </div>
            </div>
        </div>
    )
}

export default Baner
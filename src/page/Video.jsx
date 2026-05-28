import videop from "../img/video_play.svg"
import videobg from "../img/video.jpg"

function Video () {
    return(
        <div className="video">
            <div className="container">
                <img src={videobg} alt="" />
                <img className="video_play" src={videop} alt="" />
            </div>
        </div>
    )
}

export default Video
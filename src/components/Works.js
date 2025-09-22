import worksImg from "../images/img1.png";
import worksImg2 from "../images/img2.png";
import worksImg3 from "../images/img3.png";

const Works = () =>{
    return(
        <div className="works-section">
            <p>Featured Works</p>
            <div className="works-card">
                <img src={worksImg} alt="intro" />
                <div className="works-card-text">
                    <h4>Designing Dashboards</h4>
                <div className="card-text">
                    <h6>2020</h6>
                    <p>Dashboard</p>
                </div>
                    <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
                </div>
            </div>
            <div className="line"></div>
            <div className="works-card">
                <img src={worksImg2} alt="intro" />
                <div className="works-card-text">
                    <h4>Vibrant Portraits of 2020</h4>
                <div className="card-text">
                    <h6>2018</h6>
                    <p>Illustration</p>
                </div>
                    <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
                </div>
            </div>
            <div className="line"></div>
            <div className="works-card">
                <img src={worksImg3} alt="intro" />
                <div className="works-card-text">
                    <h4>36 Days of Malayalam type</h4>
                <div className="card-text">
                    <h6>2018</h6>
                    <p>Typography</p>
                </div>
                    <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
                </div>
            </div>
            <div className="line"></div>
        </div>
    )
}

export default Works
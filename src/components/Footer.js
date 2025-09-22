import footerImg from "../images/fb.png";
import footerImg2 from "../images/insta.png";
import footerImg3 from "../images/Group.png";
import footerImg4 from "../images/Linkedin.png";

const Footer = () =>{
    return(
        <div className="footer-section">
            <div className="logos">
                <img src={footerImg} alt="footer" />
                <img src={footerImg2} alt="footer" />
                <img src={footerImg3} alt="footer" />
                <img src={footerImg4} alt="footer" />
            </div>
            <p>Copyright ©2020 All rights reserved </p>
        </div>
    )
}

export default Footer
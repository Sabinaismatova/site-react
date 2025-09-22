import introImg from "../images/intorimg.png";

const Intro = () =>{
   return(
    <div className="intro-section">
       <div className="intro1">
        <h1>Hi, I am John, <br></br> Creative Technologist</h1>
        <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
        <div className="intro-btn">Download resume</div>
       </div>
       <div>
        <img src={introImg} alt="intro" />
       </div>
    </div>
   )
}

export default Intro
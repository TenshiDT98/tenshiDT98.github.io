import "./Aboutme.css"
function AboutMe(){
    return <div id = "aboutme">
        <div className="SelfieWrapper">
        <img id="Selfie" src="/Images/Selfie.png"></img>
        </div>
        <h2 id="about"> About me</h2>
        <div id="Aboutitems">
            <div id ="Introduction">
                <ul id = "aboutmelist">
                    <li id = "intro">
                        <h3 id = "Hello"> Hi I'm <span style={{color:"#5227FF"}}>Angel</span></h3>
                <p id = "paragraphintro">Born and raised in Southern California, I pursued a degree in Computer Science from <span style={{color:"#5227FF"}}>University of California-Irvine</span>. I ended up majoring in
            <span style={{color:"#5227FF"}}> Informatics</span> with a specializiation in  <span style={{color:"#5227FF"}}>Computer-Human Interaction</span>. I have worked on several projects through out my years of University, including working
             at 2 different start ups. one creating a plastic surgery app for a BioMedical Company, and another creating an esports product for a Esports Business.</p>
                    </li>
                    <li id = "video">
                    <video autoPlay muted loop playsInline id ="commandpromptvideo">
            <source src = "/Images/Command-Prompt-w-alpha.webm" type="video/webm"></source> </video>    
                    </li>
                </ul>
                
            </div>
        </div>
        <a className="navlink" href="#exp"> &#9660; </a>

    </div>
}
export default AboutMe
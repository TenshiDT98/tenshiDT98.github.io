'use client'
import GradientBlinds from "./components/GradientBlinds"
import Message from "./Message";
import NavBar from "./NavBar"
import AboutMe from "./Aboutme";
import Timeline from "./Timeline";
import References from "./References";
import SocialMedia from "./SocialMedia";

function Body(){
    return(
    <body>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 0,
        }}
      >
        <GradientBlinds angle={30}/>
      </div>

      <div style={{ position: "relative", zIndex: 2, width: "100%", pointerEvents: "none" }} className="section">
        <SocialMedia />
        <NavBar />
        <Message />
      </div>
      <div style={{ position: "relative", zIndex: 0, width: "100%", pointerEvents: "none",padding: "10rem",}} className="section">
      <AboutMe />
      </div>
      <div style={{ position: "relative", zIndex: 0, width: "100%",pointerEvents: "none", margin: "3rem",padding: "15rem" }} className="section">
      <Timeline />
      </div>
      <div style={{ position: "relative", zIndex: 0, width: "100%",pointerEvents: "none", margin: "3rem",padding: "10rem" }}className="section">
      <References />
      </div>
    </body>
  );
}
export default Body
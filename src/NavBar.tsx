import "./NavBar.css"
function NavBar(){
    return <nav className="NavBar">
        <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#aboutme">About</a></li>
        <li><a href="#exp">Experience</a></li>
        <li><a href="#refs">References</a></li>
        <li><a href="/Resume/Resume.pdf" target="blank">Resume</a></li>
        <li><a href="mailto:angeldevonte@gmail.com">Contact</a></li>
        </ul>
    </nav>
}
export default NavBar;
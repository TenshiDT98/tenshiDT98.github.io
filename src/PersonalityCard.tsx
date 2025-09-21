'use-client'
import './PersonalityCard.css'
type PersonalityProps = {
    image : string;
    name: string;
    profession: string;
    linkedIn: string;
    email: string

}
function PersonalityCard({image, name,profession,linkedIn,email} : PersonalityProps) {
    return <div id='Personality'>
        <div className='gradientwrapper'>
        <img src={image} className='PersonaPicture'></img>
        </div>
        <h2 id = "name">{name}</h2>
        <p id ="profession">{profession}</p>
        <div id = "contact">
            <a href={linkedIn}><img src="/Images/icons8-linkedin-gradient/icons8-linkedin-96.png"></img></a>
            <a href= {email}><img src="/Images/icons8-gmail-gradient/icons8-gmail-96.png"></img></a>
        </div>
    </div>
}
export default PersonalityCard
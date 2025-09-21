'use-client'
import './References.css'
import PersonalityCard from './PersonalityCard'
function References() {
    return <div id='references'>
    <h3 id="refs"> References</h3>
    <div>
        <div id= "Personas">
        <PersonalityCard image={'/Images/References/Donnell%20Layne.jpg'} name={'Donnell Layne'} profession={'STEM Educator at Moreno Valley College'} linkedIn={'https://www.linkedin.com/in/donplayne'} email={'mailto:Donnell.Layne@mvc.edu'} />
        <PersonalityCard image={'/Images/References/kasey%20nguyen.jpg'} name={'DR. Kasey Nguyen'} profession={'Computer Information Systems Professor at Moreno Valley College'} linkedIn={'https://www.linkedin.com/in/kasey-nguyen-phd-02402422'} email={'mailto:Kasey.Nguyen@mvc.edu'} />
        <PersonalityCard image={'/Images/References/Vanessa.jpg'} name={'Vanessa D. Rosales'} profession={'Happy Times Event Co. LLC CEO'} linkedIn={'https://www.linkedin.com/in/vanessadrosales'} email={'mailto:happytimes.help@gmail.com'} />
        </div>
    </div>
</div>
}
export default References
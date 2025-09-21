'use client';
import './Timeline.css'
import ExperienceTemplate from './experienceTemplate'
    const Timeline = () => {
    
    return <div className='timeline' id='timeline'>
        <h3 id = "exp"> Experience </h3>
            <div className="container-left">
                    <div className='card-wrapper'>
                    <ExperienceTemplate job ="This Website"
                    description ="Made with REACT Framework along with Tailwind CSS, Typescript, and HTML"/>
                    </div>
                
            </div>
            <div className="container-right">
                    <ExperienceTemplate job = "Plastic Surgery App- Unity-based application" description='● Developed a Unity-based application enabling 
                    doctors to annotate 3D models
                     for surgical planning, 
                    improving workflow efficiency. ● Implemented data visualization techniques for remote facial mapping.' />
            </div>
    
            
            <div className="container-left">
                    <ExperienceTemplate job = "Twitch Chatbox W/ API" description='● Crafted an aesthetically appealing chat box for streamers using HTML and CSS to improve viewer engagement.
                 ● Integrated an API to trigger alerts for new viewer subscriptions or events, providing real-time notifications.' />
            </div>
            <div className="container-right">
                
                <ExperienceTemplate job = "GAMEIN Website" description=' ● Built a full-stack web application allowing users to manage esports teams, create partnerships, and interact with sponsors. 
                    Utilized SQL for database management and queries, ensuring efficient data storage and retrieval.
                    Deployed and optimized application on AWS, ensuring scalability and reliability' />
                
            </div>
            <a className="navlink" href="#refs" id= "toreferences"> &#9660; </a>
        </div>

}
export default Timeline
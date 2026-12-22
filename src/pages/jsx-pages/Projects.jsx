import { useEffect, useState } from 'react'
import axios from 'axios'
import '../css-pages/Projects.css'
import { Link } from 'react-router';

const Projects = () => {

    const [projects, setProjects] = useState([]);

    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/projects')
            .then(res => setProjects(res.data.data))
            .catch(err => console.error(err))
    }, [])

    return (
        <div id='projects'>
        
            <div>
                {projects !== undefined && projects.map(project => (

                    <Link key={project.id} to={`/${project.id}`}>
                        {project.name}
                    
                        {project.in_progress === 1 ? 
                            <span style={{ backgroundColor: "#ffc107" }} className="badge"></span> : 
                            <span style={{ backgroundColor: "#198754" }} className="badge"></span>
                        }

                        
                    </Link>

                ))}
            </div>
        </div>
    )

}

export default Projects
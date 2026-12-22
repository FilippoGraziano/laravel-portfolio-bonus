import { useParams } from 'react-router'
import '../css-pages/Project.css'
import { useEffect, useState } from 'react';
import axios from 'axios';

const Project = () => {

    const { id } = useParams();
    const [project, setProject] = useState();

    useEffect(() => {
        axios.get(`http://127.0.0.1:8000/api/projects/${id}`)
            .then(res => setProject(res.data.data))
            .catch(err => console.error(err))
    }, [])


    return (
        project !== undefined ?
            <div id='project'>

                <h2>
                    {project.name}
                </h2>

                <span>Type: { project.type.name }</span>

                <span>Technologies: 
                    {project.technologies.map(technlogy => (
                        technlogy.name += ' '
                    ))}
                </span>
                
                <span>Period: {project.period}</span>

                <span>Summary: {project.summary}</span>

            </div> : 
        'project not found'
    )

}

export default Project
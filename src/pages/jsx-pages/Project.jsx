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

    const inProgres = (project !== undefined && project.in_progress === 1);
    const borderColor = inProgres ? '#ffc107' : '#198754';

    return (
        project !== undefined ?
            <div id='project'>

                <h2>My project</h2>

                <div id="card" style={{ borderColor: borderColor }}>

                    <h3 style={{ borderColor: borderColor }}>
                        {project.name}
                    </h3>

                    <ul>
                        {project.technologies.map(technlogy => (

                            <li key={technlogy.id} style={{ backgroundColor: `${technlogy.color}` }}>
                                {technlogy.name}
                            </li>

                        ))}
                    </ul>

                    <span>"{project.type.name}" development</span>

                    <span>
                        {project.period} of work (
                        <span style={{ color: borderColor }}>
                            {inProgres ? `Still working` : `Project Completed`}
                        </span>)
                    </span>

                    <h4>Summary</h4>
                    <p>{project.summary}</p>

                </div>

            </div> :
            'project not found'
    )

}

export default Project
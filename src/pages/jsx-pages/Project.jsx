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
            <>
                Questto è il progetto "{project.name}"
            </> : 
        'project not found'
    )

}

export default Project
import { NavLink, Outlet } from 'react-router'
import '../css-pages/ShellLayout.css'

const ShellLayout = () => {

    return (
        <>

            <header>
                
                <h1>Portfolio</h1>

                <nav>

                    <NavLink to='/'>Projects</NavLink>

                </nav>

            </header>

            <main>
                <Outlet />
            </main>

        </>
    )

}

export default ShellLayout
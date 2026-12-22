import { NavLink, Outlet } from 'react-router'
import '../css-pages/ShellLayout.css'

const ShellLayout = () => {

    return (
        <div id='shell-layout'>

            <header>

                <div className="container">
                    <h1>Portfolio</h1>

                    <nav>

                        <NavLink to='/'>Projects</NavLink>

                    </nav>
                </div>

            </header>

            <main className='container'>
                <Outlet />
            </main>

        </div>
    )

}

export default ShellLayout
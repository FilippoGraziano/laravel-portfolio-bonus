import { Outlet } from 'react-router'
import '../css-pages/ShellLayout.css'

const ShellLayout = () => {

    return (
        <>

            <header>
                <h1>Hello World</h1>
            </header>

            <main>
                <Outlet />
            </main>

        </>
    )

}

export default ShellLayout
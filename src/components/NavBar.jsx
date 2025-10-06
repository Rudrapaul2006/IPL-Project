
import { Link, Outlet } from 'react-router-dom'

const NavBar = () => {
  return (
    <>
      <div className=''>
        <Link className='mr-5' to={"/"}>Matches</Link>
        <Link to={"/pointTable/7607"}>Point Table</Link>
        {/* <Link >News</Link> */}
      </div>

      <Outlet />
    </>
  )
}

export default NavBar

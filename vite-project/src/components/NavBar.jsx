import { Link } from "react-router-dom";

function NavBar() {
  // const { id } = useParams();

  return (
    <nav className="fixed top-0 left-0 w-full h-20 grid place-items-center z-50 transition-all bg-blue">
      <div className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold">
        <Link to={"/create-page"}>CREATE</Link>
        {/* <Link to={`/edit-page/${id}`}> EDIT</Link> */}
      </div>
    </nav>
  );
}

export default NavBar;

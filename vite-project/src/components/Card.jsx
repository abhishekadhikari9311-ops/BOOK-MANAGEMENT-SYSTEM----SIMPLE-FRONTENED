import { Link } from "react-router-dom";

function Card({ ele }) {
  return (
    <Link to={`/single-page/${ele.id}`}>
      <div className="flex flex-col py-2 pr-2 bg-blue-800 w-48 flex-wrap">
        <h4 className="text-lg font-light">{ele.bookName}</h4>
        <h3 className="text-sm font-hairline">{ele.bookPrice}</h3>
      </div>
    </Link>
  );
}

export default Card;

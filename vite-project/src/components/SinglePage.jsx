import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function SinglePage() {
  const [data, setData] = useState({});
  //   const [msg, setMsg] = useState("");
  //   console.log(msg);
  //   console.log("data hi:", data);
  const { id } = useParams();
  console.log(id);

  const navigate = useNavigate();

  //   console.log(id);

  const deleteBook = async () => {
    const res = await axios.delete(`http://localhost:4000/books/${id}`);

    // console.log("res:", res.data);

    // setData(res.data.msg);

    alert(res.data.msg);

    navigate("/");
  };

  useEffect(() => {
    const singlePage = async () => {
      const res = await axios.get(`http://localhost:4000/books/${id}`);
      // console.log("res:", res.data.books);
      setData(res.data.books);
    };

    singlePage();
  }, [id]);

  return (
    <>
      <div>
        <h1>SinglePage</h1>

        {data && (
          <>
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-gray-800 sm:text-4xl lg:text-5xl fade-in">
                {data.bookName}
                {/* <span className="text-red-600">Unlimited Potential</span> */}
              </h2>
              <h3
                className="max-w-3xl mx-auto text-lg leading-relaxed text-gray-700 sm:text-xl fade-in"
                style={{ animationDelay: "0.2s" }}
              >
                {data.bookPrice}
              </h3>
            </div>

            <button
              onClick={deleteBook}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-full transition-transform transform-gpu hover:-translate-y-1 hover:shadow-lg"
            >
              Delete!
            </button>

            <button
              onClick={() => navigate(`/edit-page/${id}`)}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-full transition-transform transform-gpu hover:-translate-y-1 hover:shadow-lg"
            >
              Edit!
            </button>
          </>
        )}
      </div>
    </>
  );
}

export default SinglePage;

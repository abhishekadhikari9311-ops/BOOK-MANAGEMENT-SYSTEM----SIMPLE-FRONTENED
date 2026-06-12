// import axios from "axios";
// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
import FormPage from "./FormPage";

function EditPage() {
  // const [data, setData] = useState({
  //   bookName: "",
  //   bookPrice: "",
  //   bookAuthor: "",
  //   bookGenere: "",
  // });

  // const navigate = useNavigate();

  // const { id } = useParams();

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setData({
  //     ...data,
  //     [name]: value,
  //   });
  // };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   const res = await axios.patch(`http://localhost:4000/books/${id}`, data);
  //   console.log("res:", res);

  //   // setData({
  //   //   bookName: "",
  //   //   bookPrice: "",
  //   //   bookAuthor: "",
  //   //   bookGenere: "",
  //   // });

  //   alert(res.data.msg);

  //   navigate("/");
  // };

  // useEffect(() => {
  //   const fetchBook = async () => {
  //     const res = await axios.get(`http://localhost:4000/books/${id}`);
  //     console.log("res:", res);
  //     setData(res.data.books);
  //   };

  //   fetchBook();
  // }, [id]);

  return (
    <>
      {/* <section className="flex-grow container mx-auto p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          EDIT NEW BOOK
        </h1>
        <form
          className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md"
          onSubmit={handleSubmit}
        >
        
          <div className="mb-4">
            <label
              htmlFor="bookName"
              className="block text-gray-700 font-semibold mb-2"
            >
              BookName
            </label>
            <input
              type="text"
              id="bookName"
              name="bookName"
              onChange={handleChange}
              value={data.bookName}
              required
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter bookName..........."
            />
          </div>
       
          <div className="mb-4">
            <label
              htmlFor="bookPrice"
              className="block text-gray-700 font-semibold mb-2"
            >
              BookPrice
            </label>
            <input
              type="text"
              id="bookPrice"
              name="bookPrice"
              onChange={handleChange}
              value={data.bookPrice}
              required
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter bookPrice"
            />
          </div>
        
          <div className="mb-4">
            <label
              htmlFor="bookAuthor"
              className="block text-gray-700 font-semibold mb-2"
            >
              BookAuthor
            </label>
            <textarea
              id="bookAuthor"
              name="bookAuthor"
              onChange={handleChange}
              value={data.bookAuthor}
              required
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Write your blog content here"
            />
          </div>
        
          <div className="mb-4">
            <label
              htmlFor="bookGenre"
              className="block text-gray-700 font-semibold mb-2"
            >
              BookGenre
            </label>
            <textarea
              id="bookGenre"
              name="bookGenere"
              value={data.bookGenere}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Write your blog content here"
            />
          </div>

         
          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2.5 rounded-md font-semibold hover:bg-blue-700 transition"
            >
              Edit Book
            </button>
          </div>
        </form>
      </section> */}

      <FormPage type="edit-page" />
    </>
  );
}

export default EditPage;

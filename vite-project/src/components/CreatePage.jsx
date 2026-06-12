// import axios from "axios";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
import FormPage from "./FormPage";
// import NavBar from "./NavBar";

function CreatePage() {
  // const [data, setData] = useState({
  //   bookName: "",
  //   bookPrice: "",
  //   bookAuthor: "",
  //   bookGenere: "",
  // });

  // const navigate = useNavigate();

  // const handleChange = (e) => {
  //   // const name = e.target.name;
  //   // const value = e.target.value;
  //   const { name, value } = e.target;
  //   console.log(name, value);

  //   setData({ ...data, [name]: value });
  // };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   // console.log("Sending:", data);

  //   const res = await axios.post(`http://localhost:4000/books`, data);
  //   console.log("res:", res);

  //   alert(res.data.msg);

  //   setData({
  //     bookName: "",
  //     bookPrice: "",
  //     bookAuthor: "",
  //     bookGenere: "",
  //   });

  //   navigate("/");
  // };

  return (
    <>
      {/* <NavBar /> */}
      {/* <section className="grow container mx-auto p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          ADD NEW BOOK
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
              Add Book
            </button>
          </div>
        </form>
      </section> */}

      <FormPage type="create-page" />
    </>
  );
}

export default CreatePage;

import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
import Card from "./Card";
import NavBar from "./NavBar";

function FetchAllBooks() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchAllBooks = async () => {
      const res = await axios.get(`http://localhost:4000/books`);
      // console.log("res:", res.data.books);

      setData(res.data.books);
    };

    fetchAllBooks();
  }, []);

  return (
    <>
      <h1>FetchAllBooks</h1>
      <br />
      <br />
      <br />
      <br />
      <br />

      <NavBar />

      {data.map((ele) => {
        return <Card key={ele.id} ele={ele} />;
      })}
    </>
  );
}

export default FetchAllBooks;

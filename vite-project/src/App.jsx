import FetchAllBooks from "./components/FetchAllBooks";
import { Route, Routes } from "react-router-dom";
import SinglePage from "./components/SinglePage";
import CreatePage from "./components/CreatePage";
import EditPage from "./components/EditPage";
import FormPage from "./components/FormPage";
import NavBar from "./components/NavBar";
// import CreatePage from "./components/CreatePage";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<FetchAllBooks />} />
        <Route path="/nav-bar" element={<NavBar />} />
        <Route path="/single-page/:id" element={<SinglePage />} />
        <Route path="/create-page" element={<CreatePage />} />
        <Route path="/edit-page/:id" element={<EditPage />} />
        <Route path="/form-page" element={<FormPage />} />
      </Routes>
    </>
  );
}

export default App;

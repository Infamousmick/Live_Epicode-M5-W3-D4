import { useState, useContext } from "react";
import { Container, Collapse } from "react-bootstrap";
import { House, Search, List } from "lucide-react";
import MyForm from "../MyForm/MyForm";
import { FavoriteContext } from "../../context/FavoriteContext";
import "./MyHeader.css";

const MyHeader = ({ setSearchTerm }) => {
  const { isFavoriteOpen, setIsFavoriteOpen } = useContext(FavoriteContext);

  const toggleFavoriteOPen = () => {
    setIsFavoriteOpen(!isFavoriteOpen);
  };

  const [open, setOpen] = useState(false);

  return (
    <Container className="headerContainer d-flex flex-column justify-content-center align-items-center mt-4 bg-info p-2 mx-auto rounded">
      <nav>
        <ul className="d-flex gap-4 justify-content-center m-0 p-0 list-unstyled">
          <li className="d-flex align-items-center">
            <House color="white" />
          </li>

          <li
            className="d-flex align-items-center"
            onClick={() => setOpen(!open)}
            aria-controls="collapse-form"
            aria-expanded={open}
          >
            <Search color="white" />
          </li>
          <li className="d-flex align-items-center">
            <List color="white" onClick={toggleFavoriteOPen} />
          </li>
        </ul>
      </nav>

      <Collapse in={open}>
        <div id="collapse-form" className="mt-3 w-100">
          <MyForm setSearchTerm={setSearchTerm} />
        </div>
      </Collapse>
    </Container>
  );
};

export default MyHeader;

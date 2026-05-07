import Spinner from "react-bootstrap/Spinner";

function MySpinner() {
  return (
    <Spinner animation="border" role="status">
      <span className="visually-hidden"></span>
    </Spinner>
  );
}

export default MySpinner;

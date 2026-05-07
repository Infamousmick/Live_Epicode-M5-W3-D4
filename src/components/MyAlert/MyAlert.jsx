import Alert from "react-bootstrap/Alert";

function MyAlert({ text }) {
  return (
    <>
      <Alert variant="danger">{text}</Alert>
    </>
  );
}

export default MyAlert;

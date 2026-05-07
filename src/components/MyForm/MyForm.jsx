import { Form } from "react-bootstrap";

const MyForm = ({ setSearchTerm }) => {
  return (
    <Form className="w-100 d-flex justify-content-center">
      <Form.Group
        className="mx-auto"
        style={{ minWidth: "250px", width: "100%" }}
      >
        <Form.Label className="w-100 text-center text-white">Paese:</Form.Label>

        <Form.Control
          required
          type="text"
          placeholder="Inserisci.."
          className="text-center"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </Form.Group>
    </Form>
  );
};

export default MyForm;

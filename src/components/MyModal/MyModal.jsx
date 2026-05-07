import { Button, Modal, Container, Row, Col } from "react-bootstrap";
import { useContext } from "react";
import { FavoriteContext } from "../../context/FavoriteContext";
import MyCard from "../MyCard/MyCard";
import MyAlert from "../MyAlert/MyAlert";

function MyModal() {
  const { favorites, isFavoriteOpen, setIsFavoriteOpen } =
    useContext(FavoriteContext);

  const handleClose = () => setIsFavoriteOpen(false);

  return (
    <Modal show={isFavoriteOpen} onHide={handleClose} size="xl" centered>
      <Modal.Header closeButton>
        <Modal.Title>Paesi Preferiti</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Container>
          {favorites.length === 0 ? (
            <MyAlert
              className="text-center my-4"
              text="  Non hai ancora aggiunto nessun paese ai preferiti."
            />
          ) : (
            <Row className="g-4">
              {favorites.map((country, index) => {
                const { name, population, region, languages, maps, flagUrl } =
                  country;

                return (
                  /* La KEY va messa sulla Col! */
                  <Col key={index} xs={12} md={6} lg={4}>
                    <MyCard
                      name={name}
                      population={population}
                      region={region}
                      languages={languages}
                      flagUrl={flagUrl}
                      maps={maps}
                    />
                  </Col>
                );
              })}
            </Row>
          )}
        </Container>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Chiudi
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default MyModal;

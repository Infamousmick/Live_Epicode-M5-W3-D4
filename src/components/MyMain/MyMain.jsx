import MyCard from "../MyCard/MyCard";
import { Container, Button, Row, Col } from "react-bootstrap";
import MySpinner from "../MySpinner/MySpinner";
import MyAlert from "../MyAlert/MyAlert";
const MyMain = ({ isLoading, data }) => {
  return (
    <Container className="mt-2">
      <h1 className="fs-3 mt-3">Country Explorer</h1>
      {isLoading && <MySpinner />}
      {data.length === 0 && !isLoading && <MyAlert text="Ricerca vuota" />}

      {!isLoading && data.length > 0 && (
        <Row className="g-4 mt-4">
          {data.map((country, index) => {
            const { name, population, region, languages, maps, flags } =
              country;

            return (
              <Col xs={12} md={6} lg={4} key={index}>
                <MyCard
                  name={name.common}
                  population={population}
                  region={region}
                  languages={languages}
                  flagUrl={flags.png}
                  maps={maps}
                />
              </Col>
            );
          })}
        </Row>
      )}
    </Container>
  );
};

export default MyMain;

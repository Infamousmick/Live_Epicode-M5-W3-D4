import { Card, Button } from "react-bootstrap";
import { MapPin, List, Trash2 } from "lucide-react"; // Pignoleria: importiamo anche l'icona del cestino per quando lo rimuoviamo!
import { useContext } from "react";

import { FavoriteContext } from "../../context/FavoriteContext";

const MyCard = ({ name, population, region, languages, maps, flagUrl }) => {
  const { favorites, setFavorites } = useContext(FavoriteContext);

  const isFavorite = favorites.some((fav) => fav.name === name);

  const toggleFavorite = () => {
    if (isFavorite) {
      const newFavorites = favorites.filter((fav) => fav.name !== name);
      setFavorites(newFavorites);
    } else {
      const countryToAdd = {
        name,
        population,
        region,
        languages,
        maps,
        flagUrl,
      };
      setFavorites([...favorites, countryToAdd]);
    }
  };

  return (
    <Card
      className="shadow-lg p-3 mb-5 bg-body-tertiary rounded"
      style={{ width: "18rem" }}
    >
      <Card.Img variant="top" src={flagUrl} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>

        <ul className="list-group list-group-flush">
          <li className="list-group-item">Continente: {region}</li>
          <li className="list-group-item">
            Lingue: {languages ? Object.values(languages).join(", ") : "N/A"}
          </li>
          <li className="list-group-item">Popolazione: {population}</li>
        </ul>

        <Button
          variant="success"
          href={maps?.googleMaps}
          target="_blank"
          rel="noopener noreferrer"
          className="d-inline-flex align-items-center gap-2 mt-2 me-2"
        >
          <MapPin size={18} />
          Vai a Google Maps
        </Button>

        <Button
          variant={isFavorite ? "danger" : "dark"}
          className="d-inline-flex align-items-center gap-2 mt-2"
          onClick={toggleFavorite}
        >
          {isFavorite ? <Trash2 size={18} /> : <List size={18} />}
          {isFavorite ? "Rimuovi preferito" : "Aggiungi preferito"}
        </Button>
      </Card.Body>
    </Card>
  );
};

export default MyCard;

import "bootstrap/dist/css/bootstrap.min.css";
import BaseLayout from "./layout/BaseLayout";
import MyMain from "./components/MyMain/MyMain";
import MyModal from "./components/MyModal/MyModal";

import { FavoriteProvider } from "./context/FavoriteContext";
import { useState, useEffect } from "react";

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [err, setErr] = useState("");

  const getData = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(
        `https://restcountries.com/v3.1/name/${searchTerm}`,
      );
      const json = await response.json();

      if (!response.ok) {
        throw new Error("Errore nel caricamento dati...");
      }
      setData(json);
    } catch (err) {
      setErr(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (searchTerm !== "") {
      getData();
    }
  }, [searchTerm]);

  return (
    <FavoriteProvider>
      <BaseLayout setSearchTerm={setSearchTerm}>
        <MyMain isLoading={isLoading} data={data} />
      </BaseLayout>
      <MyModal />
    </FavoriteProvider>
  );
};

export default App;

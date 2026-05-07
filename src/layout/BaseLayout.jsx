import MyHeader from "../components/MyHeader/MyHeader";
import MyFooter from "../components/MyFooter/MyFooter";
const BaseLayout = ({ children, setSearchTerm }) => {
  return (
    <>
      <MyHeader setSearchTerm={setSearchTerm} />
      {children}
      <MyFooter />
    </>
  );
};

export default BaseLayout;

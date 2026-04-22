import Banner from "./components/Banner";
import Categories from "./components/Categories";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Popular from "./components/Popular";
import Recommended from "./components/Recommended";
import Topic from "./components/Topic";
function App() {
  return (
    <>
      <Navbar></Navbar>
      <Categories></Categories>
      <Banner></Banner>
      <Recommended></Recommended>
      <Topic></Topic>
      <Popular></Popular>
      <Footer></Footer>
    </>
  );
}
export default App;

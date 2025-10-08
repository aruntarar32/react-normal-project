import "./App.css";
import Button from "./components/button/Button";
import NavigationBar from "./components/navbar/NavigationBar";
import Banner from "./components/banner/Banner";
import ContactForm from "./components/contactForm/ContactForm";


function App() {
  return (
    <>
      <NavigationBar />
      <main className="container">
        <Banner />
        <ContactForm />
       
       
      </main>
    </>
  );
}

export default App;

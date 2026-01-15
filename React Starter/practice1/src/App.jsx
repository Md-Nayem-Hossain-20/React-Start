import Header from "./component/Header.jsx";
import Demo from "./Demo.jsx";
import Hero from "./component/Hero.jsx";
import ContactForm from "./component/ContactForm.jsx";
import Footer from "./component/Footer.jsx";



const App = () => {
  return (
    <div>
        <Header/>
        <h1>I am Learning React.</h1>
        <input placeholder="My Name" />
        <button>Submit</button>
        <div>
            <Demo />
        </div>
        <Hero/>
        <ContactForm/>
        <Footer/>
    </div>
  );
};

export default App;
// import logo from './logo.svg';
// import './App.css';

// BLUESTONE
import React, { useEffect, useState } from 'react';
import Navbar from './Bluestone/BluestoneNavbar';
import AllProducts from './Bluestone/AllProducts';
import Cart from './Bluestone/Cart';
import BluestoneHome from './Bluestone/BluestoneHome';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


// NETFLIX
// import Netflix from './Netflix_BS/Netflix';
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import FormValidation from './Netflix_BS/FormValidation';
//  import Home from './Netflix_BS/Home';
//  import Signup from './Netflix_BS/Signup';


// FINANCE BUDDY_CSS
// import FinanceApp from './FinanceBuddy_CSS/FinanceApp';



// import React from 'react';
// import UseEffectExample from './Component/UNIT 9(LIFE CYCLE)/UseEffectExample';
// import APIExample from './Component/UNIT 13 (API Example)/API';
// import FormValidation from './Pages/FormValidation';
// import EmailValidator from './Pages/Validator_Example';
// import ControlledForm from './Component/UNIT 9(LIFE CYCLE)/ControlledComponent';
// import UnControlledForm from './Component/UNIT 9(LIFE CYCLE)/UnControlledComponent';
// import PropsArrowFunction from './Component/UNIT 2 (PROPS)/PropsArrowFunction';
// import LifeCycleClassComponent from './Component/UNIT 9(LIFE CYCLE)/LifeCycle';
// import ContactForm from './Component/UNIT 7(FORM)/ContactForm';
// import ReactJSCSS from './Component/UNIT 6(CSS & BS)/ReactJSCSS';
// import TableandKeys from './Component/UNIT 5 (LIST AND KEYS)/TableandKeys';
// import TodoList from './Component/UNIT 8(useReducer&custom hook )/TodoList';
// import BasicExample from './Component/BASIC EXAMPLES/REACTBOOTSTRAP';
// import Images from './Component/DisplayImages';
// import UncontrolledExample from './Component/BASIC EXAMPLES/page';
// import FunctionalComponent from './Component/FunctionalComponent';
// import ArrowFunction from './Component/ArrowFunction';
// import ClassComponent from './Component/UNIT 4 (CLASS COMPONENT)/ClassComponent';
// import PropsFunctionalComponent from './Component/UNIT 2 (PROPS)/PropsFunctionalComponent';
// import PropsArrowFunction from './Component/UNIT 2 (PROPS)/PropsArrowFunction';
// import PropsClassComponent from './Component/UNIT 2 (PROPS)/PropsClassComponent';
// import SIC from './Component/UNIT 6(CSS & BS)/SimpleInterestCalculator'; 
// import PPF from './Component/UNIT 7(FORM)/PPF';
// import { BrowserRouter, Routes,Route } from 'react-router-dom';
// import Layout from './Pages/Layout';
// import Home from './Pages/Home';
// import Blog from './Pages/Blog';
// import Contact from './Pages/Contact';
// import NoPage from './Pages/NoPage';
// import PPF from './Pages/PPF';
// import ProductsList from './Pages/ProductList';
// import StateFunctionalComponent from './Component/UNIT 3 (STATE)/stateFunctionalComponent';
// import StateInputField from './Component/UNIT 3 (STATE)/StateInputField';
// import StateToggle from './Component/UNIT 3 (STATE)/StateToggle';
// import StateToggleMessage from './Component/StateToggle';
// import StateClassComponent from './Component/UNIT 4 (CLASS COMPONENT)/StateClassComponent';
// import ArrayListandKeys from './Component/UNIT 5 (LIST AND KEYS)/ListandKeys';
// import ObjectListandKeys from './Component/UNIT 5 (LIST AND KEYS)/ObjectListandKeys';
// import ArrayofObjects from './Component/UNIT 5 (LIST AND KEYS)/ArrayofObjects';
// import Images from './Component/UNIT 6(CSS & BS)/DisplayImages';
// import MyReducerExample from './Component/UNIT 8(useReducer&custom hook )/CounterAppuseReducer';
// import CounterComponent from './Component/UNIT 8(useReducer&custom hook )/CounterComponent';
// import Counter from './Component/UNIT 8(useReducer&custom hook )/Counter';
// import Login from './test/login';
// import login from './test/login.jpg';

function App() {
  // BLUESTONE
  const [cartItems, setCartItems] = useState([]);
  const userData = JSON.parse (localStorage.getItem("user") || '{}');
  const userIdentifier = userData?.identifier || null;
  useEffect(() => {
    if (!userIdentifier) return; 
      fetch(`http://localhost:5000/users?identifier=${userIdentifier}`)
        .then(res => res.json())
        .then(data => {
          if (data.length > 0){
            const userCart = data[0].cart || [];
            const updatedCart = userCart.map(item => ({
              ...item,
              quantity: item.quantity || 1,
              ringSize: item.ringSize || 'Select Size',
              giftMessage: item.giftMessage || 'No',
            }));
            setCartItems(updatedCart);
          }
        })
        .catch(err => console.error("Fetch cart error:", err));
  }, [userIdentifier]);


  return (
    <div className="App">
      {/* BLUESTONE */}
      <Router>
        <Navbar cartCount={cartItems.length} />
        <Routes>
          <Route path="/" element={<BluestoneHome />} />
          <Route path="/allproducts" element={<AllProducts cartItems={cartItems} setCartItems={setCartItems} />} />
          <Route path='/cart' element={<Cart cartItems={cartItems} setCartItems={setCartItems} />} />
        </Routes>
      </Router>

      {/* <Netflix/> */}
      {/* <Router>
          <Routes>
            <Route path="/" element={<FormValidation/>} />
            <Route path="/Home" element={<Home />} />
            <Route path="/Signup" element={<Signup/>} />
          </Routes>
        </Router> */}

      {/* <FinanceApp/> */}



      {/* <header className="App-header"> */}
      {/* <img src={logo} className="App-logo" alt="logo" />}
        <FunctionalComponent/>
        <ArrowFunction/>
        <ClassComponent/>
        <PropsFunctionalComponent name="MADHURI D" skills="React JS"/>
        <PropsArrowFunction name="Madhuri " salary="5000"/>
        <PropsClassComponent name="Madhuri"/>

        <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout/>}>
          <Route index element={<Home/>}/>
          <Route path ="Blog" element={<Blog/>}/>
          <Route path ="contact" element={<Contact/>}/>
          </Route>
          <Route path ="*" element={<NoPage/>}/>
        </Routes>
        </BrowserRouter> */}

      {/* <StateFunctionalComponent/> */}
      {/* <StateInputField /> */}
      {/* <StateToggle/> */}
      {/* <StateToggleMessage/> */}
      {/* <StateClassComponent/> */}
      {/* <ArrayListandKeys/> */}
      {/* <ObjectListandKeys/> */}
      {/* <ArrayofObjects/> */}
      {/* <SIC/> */}
      {/* <PPF/> */}
      {/* <BasicExample/> */}
      {/* <Images/> */}
      {/* <UncontrolledExample/> */}
      {/* <MyReducerExample/> */}
      {/* <Counter/> */}
      {/* <ReactJSCSS/> */}
      {/* <Login/> */}
      {/* <TableandKeys/> */}
      {/* <TodoList/> */}
      {/* <ContactForm/> */}
      {/* <LifeCycleClassComponent/> */}
      {/* <ControlledForm/> */}
      {/* <UnControlledForm/> */}
      {/* <ClassComponent/> */}
      {/* <CounterComponent initialValue={10}/> */}

      {/* <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout/>}>
          <Route index element={<Home/>}/>
          <Route path ="Blog" element={<Blog/>}/>
          <Route path ="contact" element={<Contact/>}/>
          <Route path="ppf" element={<PPF/>}/>
          <Route path="products" element={<ProductsList/>}/>
          <Route path="form" element={<FormValidation/>}/>
          </Route>
          <Route path ="*" element={<NoPage/>}/>
        </Routes>
        </BrowserRouter>  */}
      {/* <FormValidation/> */}
      {/* <EmailValidator/> */}
      {/* <APIExample/> */}
      {/* <UseEffectExample/> */}
      {/* <default Images/> */}
      {/* </header> */}
    </div>
  );
}

export default App;

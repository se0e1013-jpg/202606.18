import { BrowserRouter, Route, Routes } from "react-router-dom";
import './App.css';
import HomeView from "./views/HomeView";
import SubView from "./views/SubView";
import Sub2View from "./views/Sub2View";


function App() {
  return (
  
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomeView /> }/>
          <Route path="/sub_1" element={<SubView />}/>
          <Route path="/sub_2" element={<Sub2View />}/>
        </Routes>
      </BrowserRouter>
 
  );
}

export default App;

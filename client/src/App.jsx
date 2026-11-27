import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./Pages/Login";
import Home from "./Pages/Home";
import Register from "./Pages/Register";
import Communities from "./Pages/Communities";
import Quidditch from "./Pages/Quidditch";
import SPEW from "./Pages/SPEW";
import Duelling from "./Pages/Duelling";
import Potions from "./Pages/Potions";
import Hogsmeade from "./Pages/Hogsmeade";
import Events from "./Pages/Events";
import Profile from "./Pages/Profile";
import GodricGryffindor from "./Pages/GodricGryffindor";
import RowenaRavenclaw from "./Pages/RowenaRavenclaw";
import HelgaHufflepuff from "./Pages/HelgaHufflepuff";
import SalazarSlytherin from "./Pages/SalazarSlytherin";
import Dumbledore from "./Pages/Dumbledore";
import McGonagall from "./Pages/McGonagall";
import ArmandoDippet from "./Pages/Dippet";
import PhineasBlack from "./Pages/Black";
import GreatHall from "./Pages/Greathall";
import HogwartsCastle from "./Pages/castle";
import BlackLake from "./Pages/BlackLake";
import AstronomyTower from "./Pages/AstronomyTower";
import Greenhouses from "./Pages/GreenHouse";
import QuidditchPitch from "./Pages/Quidditchpitch";
import HogsmeadeStation from "./Pages/Station";
import Boathouse from "./Pages/Boathouse";
import ScrollToTop from "./components/Stt";


function App() {

  return (

    <BrowserRouter>
      <ScrollToTop/>

      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/communities" element={<Communities />} />
        <Route path="/quidditch" element={<Quidditch />} />
        <Route path="/spew" element={<SPEW />} />
        <Route path="/duelling" element={<Duelling />} />
        <Route path="/potions" element={<Potions />} />
        <Route path="/hogsmeade" element={<Hogsmeade />} />
        <Route path="/events" element={<Events />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/gryffindor-founder" element={<GodricGryffindor/>} />
        <Route path="/ravenclaw-founder" element={<RowenaRavenclaw/>}  />
        <Route path="/hufflepuff-founder" element={<HelgaHufflepuff/>} />
        <Route path="/slytherin-founder" element={<SalazarSlytherin/>} />
        <Route path="/dumbledore" element={<Dumbledore/>} />
        <Route path="/mcgonagall" element={<McGonagall/>} />
        <Route path="/dippet" element={<ArmandoDippet/>} />
        <Route path="/phineas" element={<PhineasBlack/>} />
        <Route path="/great-hall" element={<GreatHall/>} />
        <Route path="/castle" element={<HogwartsCastle/>} />
        <Route path="/lake" element={<BlackLake/>} />
        <Route path="/tower" element={<AstronomyTower/>} />
        <Route path="/green" element={<Greenhouses/>} />
        <Route path="/pitch" element={<QuidditchPitch/>} />
        <Route path="/station" element={<HogsmeadeStation/>} />
        <Route path="/boat" element={<Boathouse/>} />
    

      </Routes>

    </BrowserRouter>

  );

}

export default App;
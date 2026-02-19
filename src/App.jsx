import "./App.css";
import Banner from "./Components/Banner/Banner";
import NaveBar from "./Components/NaveBar/naveBar";
import RowPost from "./Components/Rowpost/rowPost";
import { CarsURL, OceanURL, LandscapeURL } from "./Components/Urls";

function App() {
  return (
    <div>
      <NaveBar />
      <Banner />
      <RowPost URL={CarsURL} title={'PIXEL'} size={'first'}/>
      <RowPost URL={OceanURL} title={'ACTIONPIXEL'} size={'last'} />
      <RowPost URL={LandscapeURL} title={'NATUREPIXEL'}  />
    </div>
  );
}

export default App;

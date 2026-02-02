import { Route, Routes } from "react-router";
import Home from "./page/Home";
import Publiclayout from "./layout/Publiclayout";

export const App = () => {
  return (
    <Routes>
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<Home />} />
       
      </Route>
    </Routes>
  );
};
export default App;

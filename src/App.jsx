import MyToolbar from "./NamingEvent/MyToolbar";
import Naming from "./NamingEvent/NamingEvent";
import Toolbar from "./NamingEvent/Toolbar";

const App = () => {
  return (
    <div>
      <p>this is my app</p>
      <Naming />
      <Toolbar />
      <hr />
      <MyToolbar />
    </div>
  );
};

export default App;
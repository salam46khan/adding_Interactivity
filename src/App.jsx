import MyToolbar from "./NamingEvent/MyToolbar";
import Naming from "./NamingEvent/NamingEvent";
import Toolbar from "./NamingEvent/Toolbar";
import StateTrigger from "./state/StateTrigger";

const App = () => {
  return (
    <div>
      <p>this is my app</p>
      <Naming />
      <Toolbar />
      <hr />
      <MyToolbar />
      <hr />
      <StateTrigger />
    </div>
  );
};

export default App;
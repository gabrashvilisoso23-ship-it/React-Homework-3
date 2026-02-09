import "./App.css";
import Text from "./components/   _molecules/text";
import Heder from "./components/_atoms/Heder";
import Btn from "./components/_organisms/btn";
function App() {
  return (
    <>
      <div className="main">
        <div className="blue">
          <Text />
        </div>
        <div
          className="flex
        "
        >
          <Heder />

          <Btn />
        </div>
      </div>
    </>
  );
}

export default App;

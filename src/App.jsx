import Aside from "./components/Aside";
import Header from "./components/Header";
import Container from "./ui/Container";

function App() {
  return (
    <>
      <Header />
      <Container>
        <div className="flex gap-2">
          <Aside />
        </div>
      </Container>
    </>
  );
}

export default App;

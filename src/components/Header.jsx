import Container from "../ui/Container";

const Header = () => {
  return (
    <header className="fixed w-full py-4 shadow-nav z-9999 bg-white">
      <Container>
        <div className="flex justify-between">
          <h1 className="text-3xl font-medium tracking-wide">ShopEasy</h1>
          <div
            className="grid place-items-center px-2 bg-gray-600 rounded text-white font-medium text-lg cursor-pointer"
            aria-label="Open Cart"
            tabIndex={0}
          >
            Cart 0
          </div>
        </div>
      </Container>
    </header>
  );
};

export default Header;

import Sidebar from "./Sidebar";

function Layout({ children ,setIsLoggedIn}) {
  return (
    <div className="layout">
      <Sidebar setIsLoggedIn={setIsLoggedIn} />
      {children}
    </div>
  );
}

export default Layout;
import SideBar from './SideBar.jsx'

export default function AppLayout({ children }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
     
<SideBar />
      <main style={{ flex: 1 }}>{children}</main>
    </div>
  );
}

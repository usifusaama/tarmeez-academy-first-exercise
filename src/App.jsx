import "./App.css";
import Header from "./header";
import Post from "./Post";
import SideMinu from "./SideMenu";

function App() {
  return (
    <>
      <Header />
      {/* post and sidemenue container */}
      <div style={{
        display:"flex",
        justifyContent:"center"
      }}>
        <div
          style={{
            display: "flex",
            width:"60%"
          }}
        >
          {/* post container */}
          <div
            style={{
              width: "60%",
            }}
          >
            <Post />
            <Post />
            <Post />
            <Post />
            <Post />
            <Post />
          </div>
          {/* SideMinu Container */}
          <div style={{
            width:"30%"
          }}>
            <SideMinu />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

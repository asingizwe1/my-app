import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
/**
 * App.js file. We will create a dynamic navigation component that contains three separate pages — Home, About, Insights. The Home and About pages will remain blank for now, and we will populate the Insights page in the third part of our series.
 * 
 */
/**
 * 
 Our code will:

Import all necessary modules and components.
Define the 3 functional components that will represent each page within our app. Each component will contain a heading.
Create an App function as the main component.
Use the useState hook to create a drawerOpen state variable and a setDrawerOpen function for managing the state of the sidebar drawer.
Create a toggleDrawer function that takes a boolean open as a parameter to open and close the sidebar drawer and check keyboard events like “tab” and “shift” to navigate web app accordingly.
Handle different routes (or pages) through the use of BrowserRouter, Route, Routes, and Link.
Create a navigation sidebar using MUI’s Drawer component. It is initially set to be closed and can be opened/closed by clicking the hamburger icon. The List and ListItem components are used to define each page and navigate between different pages.
Create a navigation button with the ☰ symbol placed in the top-left corner. Clicking on this symbol opens the sidebar.
Define the routes for each page inside the Routes component. 
 * 
 */
const Home = () => (
  <div>
    <h2>Home</h2>
  </div>
);
const About = () => (
  <div>
    <h2>About</h2>
  </div>
);
const Insights = () => (
  <div>
    <h2>Insights</h2>
  </div>
);

function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }

    setDrawerOpen(open);
  };

  return (
    <Router>
      <div>
        <Drawer
          anchor="left"
          open={drawerOpen}
          onClose={toggleDrawer(false)}
          PaperProps={{ style: { width: "15%" } }}
        >
          <List>
            <ListItem button key="home">
              <Link to="/" onClick={() => setDrawerOpen(false)}>
                <ListItemText primary="Home" />
              </Link>
            </ListItem>
            <ListItem button key="about">
              <Link to="/about" onClick={() => setDrawerOpen(false)}>
                <ListItemText primary="About" />
              </Link>
            </ListItem>
            <ListItem button key="insights">
              <Link to="/insights" onClick={() => setDrawerOpen(false)}>
                <ListItemText primary="Insights" />
              </Link>
            </ListItem>
          </List>
        </Drawer>

        <nav>
          <button onClick={toggleDrawer(true)} style={{ cursor: "pointer" }}>
            ☰
          </button>
        </nav>

        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
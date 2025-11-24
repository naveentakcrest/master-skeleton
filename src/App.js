// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// // export default App;
// import LeftNavLayout from "./core/layouts/LeftNavLayout";
// import Home from "./core/pages/Home";

// function App() {
//   return (
//     <LeftNavLayout>
//       <Home />
//     </LeftNavLayout>
//   );
// }

// export default App;

import { useState, useEffect } from "react";
import { loadClientConfig } from "./config/loadConfig";

import LeftNavLayout from "./core/layouts/LeftNavLayout";
import TopNavLayout from "./core/layouts/TopNavLayout";
import Home from "./core/pages/Home";

const layouts = {
  left: LeftNavLayout,
  top: TopNavLayout
};

function App() {
  // 🔥 SELECT WHICH CLIENT VERSION YOU WANT TO RUN
  const CLIENT_ID = "clientA"; 
  // clientB
  // default

  const [config, setConfig] = useState(null);

  useEffect(() => {
    loadClientConfig(CLIENT_ID).then(setConfig);
  }, []);

  if (!config) return <div>Loading...</div>;

  // select correct layout
  const Layout = layouts[config.layout.type];

  return (
    <Layout config={config}>
      <Home />
    </Layout>
  );
}

export default App;


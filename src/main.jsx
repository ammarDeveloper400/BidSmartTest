// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import { AppWrapper } from './components/pageMetaData/PageMeta.jsx'

// createRoot(document.getElementById('root')).render(
//   <AppWrapper>
//     <App />
//   </AppWrapper>,
// )

import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { store } from "./store/store";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // ✅ needed for styles
import { AppWrapper } from "./components/pageMetaData/PageMeta";
import { Provider } from "react-redux";

createRoot(document.getElementById("root")).render(
  <AppWrapper>
    <Provider store={store}>
     
        <App />
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
        />
    </Provider>
  </AppWrapper>
);

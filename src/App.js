import { Provider } from 'react-redux';
import { Routes, Route } from 'react-router-dom';
import store from './utils/store';
import Header from './components/Header';
import Body from './components/Body';
import MainContainer from './components/MainContainer';
import WatchPage from './components/WatchPage';

function App() {
  return (
    <Provider store={store}>
      <Header />
      <Routes>
        <Route path="/" element={<Body />}>
          <Route index element={<MainContainer />} />
          <Route path="watch" element={<WatchPage />} />
        </Route>
      </Routes>
    </Provider>
  );
}
export default App;
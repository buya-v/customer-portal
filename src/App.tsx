import { useStore } from './store/store';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';

function App() {
  const user = useStore((state) => state.user);

  return (
    <div className="font-main text-base text-slate-900">
      {user ? <Dashboard /> : <Login />}
    </div>
  );
}

export default App;
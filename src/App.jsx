import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { RegisterModal } from "./components/RegisterModal";
import { MainScreen } from "./components/MainScreen";

function Navigation() {
  const { userName } = useAuth();

  // Se NÃO tem nome, mostra o Modal (SignUp)
  if (!userName || userName.trim() === "") {
    return <RegisterModal />;
  }

  // Se JÁ TEM nome, mostra a MainScreen (Dashboard)
  return <MainScreen />;
}

export default function App() {
  return (
    <AuthProvider>
      <Navigation />
    </AuthProvider>
  );
}

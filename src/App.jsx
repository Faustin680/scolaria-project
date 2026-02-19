import { RouterProvider } from "react-router-dom";
import router from "./App/router/AppRouter";
import { useEffect } from "react";
import { useAuth } from "@clerk/clerk-react";
import { setAuthToken } from "./services/api";

function App() {
  console.log("App render"); // 🔎 Permet de voir si ça boucle

  const { getToken, isSignedIn } = useAuth();

  useEffect(() => {
    const setupToken = async () => {
      try {
        if (isSignedIn) {
          const token = await getToken();
          setAuthToken(token);
        } else {
          setAuthToken(null);
        }
      } catch (error) {
        console.error("Erreur récupération token:", error);
        setAuthToken(null);
      }
    };

    setupToken();
  }, [isSignedIn]); // ✅ on dépend seulement de isSignedIn

  return <RouterProvider router={router} />;
}

export default App;

import { useDispatch } from "react-redux";
import { saveNameState, saveUserRole} from "../redux/slices/AuthSlice";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [user, setUser] = useState ('');
  const [rol, setRol] = useState ('');

  const handleAuth = () => {
    dispatch(saveNameState(user));
     dispatch(saveUserRole(rol));
    navigate("/store");
  };
  
  return (
    <>
      <h1>  Log in</h1>
      <input type="text" placeholder="nombre" value={user}
       onChange={(e) => setUser(e.target.value)}/>

      <h2>escribe que te gustaria ser</h2>
       <input type="text" placeholder="rol" value={rol} 
       onChange={(e) => setRol(e.target.value)} />
       <button onClick={handleAuth}>guardar</button>



    </>
  );
};

export default Login;
import { Navigate } from 'react-router-dom';






export function RequireLogin({children, user, Loading}) {
  if(Loading){
    return <div>Loading...</div>
  } else if (user === null) {
    return <Navigate to="/login" replace />;
  } else {
    return children;
  }
  
}


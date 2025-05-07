import { useLocation } from 'react-router-dom';
//import ConfirmCodePage from '@/views/signupPage/ConfirmCode/ConfirmCodePage';
import ConfirmCodeForm from './ConfirmCode';

const ConfirmCodeWrapper = () => {
  const location = useLocation();
  const email = location.state?.email;

  if (!email) {
    return <p className="text-danger">Missing email for verification.</p>;
  }

  return <ConfirmCodeForm email={email} />;
};
export default ConfirmCodeWrapper;
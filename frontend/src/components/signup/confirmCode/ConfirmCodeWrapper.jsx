import { useLocation } from 'react-router-dom';
import Description from '@/components/common/description/Description';
import ConfirmCodeForm from './ConfirmCode';


const ConfirmCodeWrapper = () => {
  const location = useLocation();
  const email = location.state?.email;

  if (!email) {
    return (
      <Description className="text-danger">
        <strong>Missing email for verification</strong>
        Please check your email and try again.
      </Description>
    );
  }

  return <ConfirmCodeForm email={email} />;
};
export default ConfirmCodeWrapper;
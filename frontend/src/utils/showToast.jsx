import { toast } from "react-toastify";
import IconImage from "@/components/common/IconImage/IconImage";

export const showToast = (title, message, onClick, toastId = undefined) => {

  toast.info(
    <div className="cursor-pointer d-flex align-items-start gap-2" data-toast-id={toastId}>
      <IconImage iconClass="bi bi-bell-fill" size={24} />
      <div>
        <strong>{title}</strong>
        <div>{message}</div>
      </div>
    </div>,
    {
      toastId, 
      position: "top-right",
      autoClose: 4000,
      closeOnClick: false,
      pauseOnHover: true,
      icon: false,
      onClick: () => {
        console.log("🖱️ Toast clicked:", toastId);
        if (onClick) onClick();
        if (toastId) toast.dismiss(toastId);
      },
    }
  );
};

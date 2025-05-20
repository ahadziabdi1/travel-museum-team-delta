import { toast } from 'react-toastify';
import IconImage from '@/components/common/IconImage/IconImage';
import React from 'react';

export const showToast = (title, message) => {
  console.log('🔥 showToast called:', title, message); // <- ADD THIS!

  toast.info(
    <div className="d-flex align-items-start gap-2">
      <IconImage iconClass="bi bi-bell-fill" size={24} />
      <div>
        <strong>{title}</strong>
        <div>{message}</div>
      </div>
    </div>,
    {
      position: 'top-right',
      autoClose: 3000,
      closeOnClick: true,
      pauseOnHover: true,
      icon: false, 
    }
  );
};

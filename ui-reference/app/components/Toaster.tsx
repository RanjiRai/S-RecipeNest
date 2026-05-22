import { useApp } from '../context/AppContext';
import { useEffect } from 'react';
import { toast } from 'sonner';

export function Toaster() {
  const { notifications } = useApp();

  useEffect(() => {
    notifications.forEach((notification) => {
      if (notification.type === 'success') {
        toast.success(notification.message);
      } else if (notification.type === 'error') {
        toast.error(notification.message);
      } else {
        toast.info(notification.message);
      }
    });
  }, [notifications]);

  return null;
}

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeNotification } from '../../store/slices/notificationsSlice';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';

const Notification = () => {
  const dispatch = useDispatch();
  const notifications = useSelector((state) => state.notifications.notifications);

  useEffect(() => {
    notifications.forEach((notification) => {
      if (notification.autoClose !== false) {
        const timer = setTimeout(() => {
          dispatch(removeNotification(notification.id));
        }, notification.duration || 5000);
        return () => clearTimeout(timer);
      }
    });
  }, [notifications, dispatch]);

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="text-green-400" size={24} />;
      case 'error':
        return <XCircle className="text-red-400" size={24} />;
      case 'warning':
        return <AlertCircle className="text-yellow-400" size={24} />;
      default:
        return <Info className="text-blue-400" size={24} />;
    }
  };

  const getBackgroundColor = (type) => {
    switch (type) {
      case 'success':
        return 'bg-green-900 border-green-600';
      case 'error':
        return 'bg-red-900 border-red-600';
      case 'warning':
        return 'bg-yellow-900 border-yellow-600';
      default:
        return 'bg-blue-900 border-blue-600';
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-md">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`${getBackgroundColor(notification.type)} border rounded-lg shadow-lg p-4 flex items-start space-x-3 animate-slide-in`}
        >
          {getIcon(notification.type)}
          <div className="flex-1">
            <p className="text-white font-semibold">{notification.message}</p>
            {notification.description && (
              <p className="text-gray-300 text-sm mt-1">{notification.description}</p>
            )}
          </div>
          <button
            onClick={() => dispatch(removeNotification(notification.id))}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default Notification;

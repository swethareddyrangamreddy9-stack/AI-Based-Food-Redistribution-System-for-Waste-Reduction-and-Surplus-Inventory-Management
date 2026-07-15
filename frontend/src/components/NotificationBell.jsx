import React, { useEffect, useState } from "react";

function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [show, setShow] = useState(false);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) return;

    const response = await fetch(
      `http://localhost:5000/api/notifications/${user._id}`
    );

    const data = await response.json();

    if (data.success) {
      setNotifications(data.notifications);
    }
  };

  const markAsRead = async (id) => {
    await fetch(
      `http://localhost:5000/api/notifications/read/${id}`,
      {
        method: "PUT",
      }
    );

    fetchNotifications();
  };

  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div className="dropdown">

      <button
        className="btn btn-light position-relative"
        onClick={() => setShow(!show)}
      >
        🔔

        {unread > 0 && (
          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
          >
            {unread}
          </span>
        )}
      </button>

      {show && (

        <div
          className="dropdown-menu dropdown-menu-end show p-2"
          style={{
            width: "320px",
            maxHeight: "350px",
            overflowY: "auto",
          }}
        >

          <h6 className="dropdown-header">
            Notifications
          </h6>

          {notifications.length === 0 ? (
            <p className="text-center mt-2">
              No Notifications
            </p>
          ) : (

            notifications.map((item) => (

              <div
                key={item._id}
                className={`border rounded p-2 mb-2 ${
                  item.read ? "bg-light" : "bg-warning-subtle"
                }`}
              >
                <strong>{item.title}</strong>

                <br />

                <small>{item.message}</small>

                <br />

                <button
                  className="btn btn-link btn-sm p-0 mt-1"
                  onClick={() => markAsRead(item._id)}
                >
                  Mark as Read
                </button>
              </div>

            ))

          )}

        </div>

      )}

    </div>
  );
}

export default NotificationBell;
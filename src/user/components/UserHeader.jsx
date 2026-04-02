import React, { useEffect, useState } from "react";
import {
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import { HiBell } from "react-icons/hi";
import { io } from "socket.io-client";
import { useNavigate } from "react-router-dom";
import { getuserAPI } from "../../../services/allAPIs";
import { serverURL } from "../../../services/serverURL";
import Darkmode from "../../pages/Darkmode";
const socket = io("http://localhost:3000");

function UserHeader() {
  const [token, setToken] = useState("");
  const [userdetails, setUserdetails] = useState({});
  const [data, setData] = useState({});

  const [notifications, setNotifications] = useState([]);
  const [openNotif, setOpenNotif] = useState(false);
  const [unread, setUnread] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    const storedUser = sessionStorage.getItem("userdetails");

    setToken(storedToken || "");
    setUserdetails(storedUser ? JSON.parse(storedUser) : {});
  }, []);

  const getuser = async () => {
    try {
      const reqHeader = { Authorization: `Bearer ${token}` };
      const res = await getuserAPI(reqHeader);
      setData(res.data.response);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (token) getuser();
  }, [token]);

  useEffect(() => {
    socket.emit("join", "traditio User");

    socket.on("loadNotifications", (list) => {
      setNotifications(list);
      setUnread(list.length);
    });

    socket.on("receiveNotification", (notif) => {
      setNotifications((prev) => [notif, ...prev]);
      setUnread((prev) => prev + 1);
    });

    return () => {
      socket.off("loadNotifications");
      socket.off("receiveNotification");
    };
  }, []);

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n._id !== id));
    setUnread((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const markAllRead = () => {
    setUnread(0);
    setOpenNotif(false);
  };

  return (
    <Navbar
      fluid
      rounded
      className="!bg-black/50 text-white shadow-2xl fixed top-0 left-0 w-full z-50"
    >
      <NavbarBrand href="/">
        <img
          src="https://img.freepik.com/premium-vector/kerala-theyyam-vector-illustration_707235-7.jpg"
          className="mr-3 h-6 sm:h-9"
          alt="TradiTioLink Logo"
        />
        <span className="self-center text-xl font-semibold">
          TradiTioLink
        </span>
      </NavbarBrand>

      <div className="flex md:order-2 items-center gap-4 relative">
        <Darkmode/>
        
        <button onClick={() => setOpenNotif(!openNotif)} className="relative">
          <HiBell className="h-6 w-6" />
          {unread > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-xs px-2 rounded-full">
              {unread}
            </span>
          )}
        </button>

        {openNotif && (
          <div className="absolute right-0 top-12 w-72 bg-white border border-gray-200 rounded-md shadow-md z-50">
            <div className="flex justify-between items-center px-3 py-2 border-b">
              <span className="font-semibold text-sm text-gray-800">
                Notifications
              </span>
              <button
                onClick={markAllRead}
                className="text-xs text-blue-600"
              >
                Mark all read
              </button>
            </div>

            <ul className="max-h-64 overflow-y-auto">
              {notifications.length ? (
                notifications.map((n) => (
                  <li
                    key={n._id}
                    className="px-3 py-2 border-b last:border-none flex justify-between gap-2"
                  >
                    <div className="text-sm">
                      <p className="font-medium text-gray-800">
                        {n.title}
                      </p>
                      <p className="text-gray-600">
                        {n.message}
                      </p>
                    </div>

                    <button
                      onClick={() => deleteNotification(n._id)}
                      className="text-gray-400 hover:text-red-500 text-xs"
                      title="Delete"
                    >
                      ✕
                    </button>
                  </li>
                ))
              ) : (
                <li className="p-4 text-center text-sm text-gray-400">
                  No notifications
                </li>
              )}
            </ul>
          </div>
        )}

        <Dropdown
          arrowIcon={false}
          inline
          label={
            <img
              src={
                data?.profile
                  ? `${serverURL}/uploads/${data.profile}`
                  : userdetails.profile
                  ? `${serverURL}/uploads/${userdetails.profile}`
                  : "https://wallpapers.com/images/hd/professional-profile-pictures-1080-x-1080-460wjhrkbwdcp1ig.jpg"
              }
              alt="profile"
              className="rounded-full w-10 h-10"
            />
          }
        >
          <DropdownHeader>
            <span className="block text-sm">
              {data?.username || userdetails.username}
            </span>
            <span className="block text-sm truncate">
              {data?.email || userdetails.email}
            </span>
          </DropdownHeader>

          <DropdownItem onClick={() => navigate("/user/profile")}>
            Profile
          </DropdownItem>

          <DropdownDivider />

          <DropdownItem
            onClick={() => {
              sessionStorage.clear();
              navigate("/");
            }}
          >
            Sign out
          </DropdownItem>
        </Dropdown>

        <NavbarToggle />
      </div>

      <NavbarCollapse>
        <NavbarLink href="/user" active>
          Home
        </NavbarLink>
        <NavbarLink href="/user/about">About</NavbarLink>
        <NavbarLink href="/user/events">Events</NavbarLink>
        <NavbarLink href="/user/gallery">History</NavbarLink>
        <NavbarLink href="/user/memories">Posts</NavbarLink>
        <NavbarLink href="/user/contact">Contact</NavbarLink>
      </NavbarCollapse>
    </Navbar>
  );
}

export default UserHeader;

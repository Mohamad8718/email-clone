import React from "react";
import "./Header.css";
import { Avatar, IconButton } from "@mui/material";
import HeaderLogo from "../assets/gmail_logo.png";
import MenuIcon from "@mui/icons-material/Menu";
import {
  Apps,
  ArrowDropDown,
  Notifications,
  Search,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { logout, selectUser } from "../features/userSlice";
import { auth } from "../firebase";

const Header = () => {
  const user = useSelector(selectUser);
  const dispatch = useDispatch();

  const signOut = () => {
    auth.signOut().then(() => {
      dispatch(logout());
    });
  };

  return (
    <div className="header">
      <div className="header__left">
        <IconButton>
          <MenuIcon />
        </IconButton>
        <img className="header__left__img" src={HeaderLogo} alt="" />
      </div>

      <div className="header__middle">
        <Search />
        <input
          className="header__middle__input"
          placeholder="Search mail"
          type="text"
        />
        <ArrowDropDown className="header__inputCaret" />
      </div>

      <div className="header__right">
        <IconButton>
          <Apps />
        </IconButton>
        <IconButton>
          <Notifications />
        </IconButton>
        <Avatar onClick={signOut} src={user?.photoUrl} />
      </div>
    </div>
  );
};

export default Header;

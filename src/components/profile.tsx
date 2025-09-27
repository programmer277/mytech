import { useEffect, useState } from "react";
import {
  Menu,
  MenuItem,
  Button,
  ListItemText,
  Divider,
} from "@mui/material";
import { LogoutButton } from "./logout";
import { api } from "../service/api";

interface User {
  id: string;
  email: string;
  role: string;
}

const Profile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  useEffect(() => {
    const getUser = async () => {
      try {
        const response = await api.get("/auth/me");
        setUser(response.data);
      } catch (err) {
        console.log(err);
      }
    };
    getUser();
  }, []);

  return (
    <>
      <Button onClick={handleClick} variant="outlined">
        Profile
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        onClick={handleClose}
      >
        <MenuItem>
          <ListItemText primary={user?.email} />
        </MenuItem>
        <MenuItem>
          <ListItemText primary={user?.role} />
        </MenuItem>
        <Divider />
        <MenuItem>
          <LogoutButton />
        </MenuItem>
      </Menu>
    </>
  );
};

export default Profile;

import { homeControlador, home } from '../modules/home/index.js';
import { 
  usersControlador, 
  users, 
  editUser, 
  editUserControlador, 
  deleteUser, 
  deleteUserControlador, 
  listUser, 
  listUserControlador
} from '../modules/users/index.js';


export const routes = [
  {
    path: "#",
    view: home,
    init: homeControlador
  },
  {
    path: "home",
    view: home,
    init: homeControlador
  },
  {
    path: "users",
    view: users,
    init: usersControlador
  },
  {
    path: "listUser",
    view: listUser,
    init: listUserControlador
  },
  {
    path: "editUser",
    view: editUser,
    init: editUserControlador
  },
  {
    path: "deleteUser",
    view: deleteUser,
    init: deleteUserControlador
  }
];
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
    path: "#/home",
    view: home,
    init: homeControlador
  },
  {
    path: "#/users",
    view: users,
    init: usersControlador
  },
  {
    path: "#/users-list",
    view: listUser,
    init: listUserControlador
  },
  {
    path: "#/users/edit/:id",
    view: editUser,
    init: editUserControlador
  },
    {
    path: "#deleteUser",
    view: deleteUser,
    init: deleteUserControlador
  },
  {
    path: "#/users/delete/:id",
    view: deleteUser,
    init: deleteUserControlador
  }
];
